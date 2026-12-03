import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getAnimeKey() {
  return ['anime'] as const
}

export function getCharactersKey() {
  return ['characters'] as const
}

export function getClubsKey() {
  return ['clubs'] as const
}

export function getGenresKey() {
  return ['genres'] as const
}

export function getMagazinesKey() {
  return ['magazines'] as const
}

export function getMangaKey() {
  return ['manga'] as const
}

export function getPeopleKey() {
  return ['people'] as const
}

export function getProducersKey() {
  return ['producers'] as const
}

export function getRandomKey() {
  return ['random'] as const
}

export function getRecommendationsKey() {
  return ['recommendations'] as const
}

export function getReviewsKey() {
  return ['reviews'] as const
}

export function getSchedulesKey() {
  return ['schedules'] as const
}

export function getSeasonsKey() {
  return ['seasons'] as const
}

export function getTopKey() {
  return ['top'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getWatchKey() {
  return ['watch'] as const
}

export function getAnimeIdFullQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
) {
  return ['anime', '/anime/{id}/full', toValue(params)] as const
}

export function getAnimeIdFullQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  options?: Parameters<ReturnType<typeof client.anime>['full']['get']>[0],
) {
  return {
    queryKey: computed(() => getAnimeIdFullQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .anime(toValue(params))
        .full.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnimeIdFull<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['full']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['full']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['full']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['full']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnimeIdFullQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.anime>['full']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAnimeIdFullQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .anime(toValue(params))
          .full.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnimeIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>) {
  return ['anime', '/anime/{id}', toValue(params)] as const
}

export function getAnimeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  options?: Parameters<ReturnType<typeof client.anime>['get']>[0],
) {
  return {
    queryKey: computed(() => getAnimeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .anime(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnimeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.anime>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnimeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.anime>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAnimeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .anime(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnimeIdCharactersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
) {
  return ['anime', '/anime/{id}/characters', toValue(params)] as const
}

export function getAnimeIdCharactersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  options?: Parameters<ReturnType<typeof client.anime>['characters']['get']>[0],
) {
  return {
    queryKey: computed(() => getAnimeIdCharactersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .anime(toValue(params))
        .characters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnimeIdCharacters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['characters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['characters']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['characters']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['characters']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnimeIdCharactersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.anime>['characters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAnimeIdCharactersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .anime(toValue(params))
          .characters.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnimeIdStaffQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
) {
  return ['anime', '/anime/{id}/staff', toValue(params)] as const
}

export function getAnimeIdStaffQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  options?: Parameters<ReturnType<typeof client.anime>['staff']['get']>[0],
) {
  return {
    queryKey: computed(() => getAnimeIdStaffQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .anime(toValue(params))
        .staff.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnimeIdStaff<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['staff']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['staff']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['staff']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['staff']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnimeIdStaffQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.anime>['staff']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAnimeIdStaffQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .anime(toValue(params))
          .staff.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnimeIdEpisodesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  options?: Parameters<ReturnType<typeof client.anime>['episodes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['anime', '/anime/{id}/episodes', toValue(params), keyArgs] as const
}

export function getAnimeIdEpisodesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  options?: Parameters<ReturnType<typeof client.anime>['episodes']['get']>[0],
) {
  return {
    queryKey: computed(() => getAnimeIdEpisodesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .anime(toValue(params))
        .episodes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnimeIdEpisodes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['episodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['episodes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['episodes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['episodes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnimeIdEpisodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.anime>['episodes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAnimeIdEpisodesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .anime(toValue(params))
          .episodes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnimeIdEpisodesEpisodeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.anime>['episodes']>[0]>,
) {
  return ['anime', '/anime/{id}/episodes/{episode}', toValue(params), toValue(params2)] as const
}

export function getAnimeIdEpisodesEpisodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.anime>['episodes']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.anime>['episodes']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAnimeIdEpisodesEpisodeQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .anime(toValue(params))
        .episodes(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnimeIdEpisodesEpisode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.anime>['episodes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.anime>['episodes']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.anime>['episodes']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.anime>['episodes']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.anime>['episodes']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnimeIdEpisodesEpisodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.anime>['episodes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAnimeIdEpisodesEpisodeQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .anime(toValue(params))
          .episodes(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnimeIdNewsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  options?: Parameters<ReturnType<typeof client.anime>['news']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['anime', '/anime/{id}/news', toValue(params), keyArgs] as const
}

export function getAnimeIdNewsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  options?: Parameters<ReturnType<typeof client.anime>['news']['get']>[0],
) {
  return {
    queryKey: computed(() => getAnimeIdNewsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .anime(toValue(params))
        .news.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnimeIdNews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['news']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['news']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['news']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['news']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnimeIdNewsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.anime>['news']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAnimeIdNewsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .anime(toValue(params))
          .news.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnimeIdForumQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  options?: Parameters<ReturnType<typeof client.anime>['forum']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['anime', '/anime/{id}/forum', toValue(params), keyArgs] as const
}

export function getAnimeIdForumQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  options?: Parameters<ReturnType<typeof client.anime>['forum']['get']>[0],
) {
  return {
    queryKey: computed(() => getAnimeIdForumQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .anime(toValue(params))
        .forum.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnimeIdForum<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['forum']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['forum']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['forum']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['forum']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnimeIdForumQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.anime>['forum']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAnimeIdForumQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .anime(toValue(params))
          .forum.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnimeIdVideosQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
) {
  return ['anime', '/anime/{id}/videos', toValue(params)] as const
}

export function getAnimeIdVideosQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  options?: Parameters<ReturnType<typeof client.anime>['videos']['get']>[0],
) {
  return {
    queryKey: computed(() => getAnimeIdVideosQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .anime(toValue(params))
        .videos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnimeIdVideos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['videos']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['videos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['videos']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnimeIdVideosQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.anime>['videos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAnimeIdVideosQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .anime(toValue(params))
          .videos.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnimeIdVideosEpisodesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  options?: Parameters<ReturnType<typeof client.anime>['videos']['episodes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['anime', '/anime/{id}/videos/episodes', toValue(params), keyArgs] as const
}

export function getAnimeIdVideosEpisodesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  options?: Parameters<ReturnType<typeof client.anime>['videos']['episodes']['get']>[0],
) {
  return {
    queryKey: computed(() => getAnimeIdVideosEpisodesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .anime(toValue(params))
        .videos.episodes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnimeIdVideosEpisodes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['videos']['episodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['videos']['episodes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['videos']['episodes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['videos']['episodes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnimeIdVideosEpisodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.anime>['videos']['episodes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAnimeIdVideosEpisodesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .anime(toValue(params))
          .videos.episodes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnimeIdPicturesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
) {
  return ['anime', '/anime/{id}/pictures', toValue(params)] as const
}

export function getAnimeIdPicturesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  options?: Parameters<ReturnType<typeof client.anime>['pictures']['get']>[0],
) {
  return {
    queryKey: computed(() => getAnimeIdPicturesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .anime(toValue(params))
        .pictures.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnimeIdPictures<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['pictures']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['pictures']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['pictures']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['pictures']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnimeIdPicturesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.anime>['pictures']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAnimeIdPicturesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .anime(toValue(params))
          .pictures.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnimeIdStatisticsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
) {
  return ['anime', '/anime/{id}/statistics', toValue(params)] as const
}

export function getAnimeIdStatisticsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  options?: Parameters<ReturnType<typeof client.anime>['statistics']['get']>[0],
) {
  return {
    queryKey: computed(() => getAnimeIdStatisticsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .anime(toValue(params))
        .statistics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnimeIdStatistics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['statistics']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['statistics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['statistics']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnimeIdStatisticsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.anime>['statistics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAnimeIdStatisticsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .anime(toValue(params))
          .statistics.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnimeIdMoreinfoQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
) {
  return ['anime', '/anime/{id}/moreinfo', toValue(params)] as const
}

export function getAnimeIdMoreinfoQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  options?: Parameters<ReturnType<typeof client.anime>['moreinfo']['get']>[0],
) {
  return {
    queryKey: computed(() => getAnimeIdMoreinfoQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .anime(toValue(params))
        .moreinfo.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnimeIdMoreinfo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['moreinfo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['moreinfo']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['moreinfo']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['moreinfo']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnimeIdMoreinfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.anime>['moreinfo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAnimeIdMoreinfoQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .anime(toValue(params))
          .moreinfo.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnimeIdRecommendationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
) {
  return ['anime', '/anime/{id}/recommendations', toValue(params)] as const
}

export function getAnimeIdRecommendationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  options?: Parameters<ReturnType<typeof client.anime>['recommendations']['get']>[0],
) {
  return {
    queryKey: computed(() => getAnimeIdRecommendationsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .anime(toValue(params))
        .recommendations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnimeIdRecommendations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['recommendations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['recommendations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['recommendations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['recommendations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnimeIdRecommendationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.anime>['recommendations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAnimeIdRecommendationsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .anime(toValue(params))
          .recommendations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnimeIdUserupdatesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  options?: Parameters<ReturnType<typeof client.anime>['userupdates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['anime', '/anime/{id}/userupdates', toValue(params), keyArgs] as const
}

export function getAnimeIdUserupdatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  options?: Parameters<ReturnType<typeof client.anime>['userupdates']['get']>[0],
) {
  return {
    queryKey: computed(() => getAnimeIdUserupdatesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .anime(toValue(params))
        .userupdates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnimeIdUserupdates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['userupdates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['userupdates']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['userupdates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['userupdates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnimeIdUserupdatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.anime>['userupdates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAnimeIdUserupdatesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .anime(toValue(params))
          .userupdates.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnimeIdReviewsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  options?: Parameters<ReturnType<typeof client.anime>['reviews']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['anime', '/anime/{id}/reviews', toValue(params), keyArgs] as const
}

export function getAnimeIdReviewsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  options?: Parameters<ReturnType<typeof client.anime>['reviews']['get']>[0],
) {
  return {
    queryKey: computed(() => getAnimeIdReviewsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .anime(toValue(params))
        .reviews.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnimeIdReviews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['reviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['reviews']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['reviews']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['reviews']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnimeIdReviewsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.anime>['reviews']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAnimeIdReviewsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .anime(toValue(params))
          .reviews.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnimeIdRelationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
) {
  return ['anime', '/anime/{id}/relations', toValue(params)] as const
}

export function getAnimeIdRelationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  options?: Parameters<ReturnType<typeof client.anime>['relations']['get']>[0],
) {
  return {
    queryKey: computed(() => getAnimeIdRelationsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .anime(toValue(params))
        .relations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnimeIdRelations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['relations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['relations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['relations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['relations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnimeIdRelationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.anime>['relations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAnimeIdRelationsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .anime(toValue(params))
          .relations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnimeIdThemesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
) {
  return ['anime', '/anime/{id}/themes', toValue(params)] as const
}

export function getAnimeIdThemesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  options?: Parameters<ReturnType<typeof client.anime>['themes']['get']>[0],
) {
  return {
    queryKey: computed(() => getAnimeIdThemesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .anime(toValue(params))
        .themes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnimeIdThemes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['themes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['themes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['themes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['themes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnimeIdThemesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.anime>['themes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAnimeIdThemesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .anime(toValue(params))
          .themes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnimeIdExternalQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
) {
  return ['anime', '/anime/{id}/external', toValue(params)] as const
}

export function getAnimeIdExternalQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  options?: Parameters<ReturnType<typeof client.anime>['external']['get']>[0],
) {
  return {
    queryKey: computed(() => getAnimeIdExternalQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .anime(toValue(params))
        .external.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnimeIdExternal<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['external']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['external']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['external']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['external']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnimeIdExternalQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.anime>['external']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAnimeIdExternalQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .anime(toValue(params))
          .external.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnimeIdStreamingQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
) {
  return ['anime', '/anime/{id}/streaming', toValue(params)] as const
}

export function getAnimeIdStreamingQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  options?: Parameters<ReturnType<typeof client.anime>['streaming']['get']>[0],
) {
  return {
    queryKey: computed(() => getAnimeIdStreamingQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .anime(toValue(params))
        .streaming.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnimeIdStreaming<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['streaming']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['streaming']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.anime>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['streaming']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['streaming']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnimeIdStreamingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.anime>['streaming']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAnimeIdStreamingQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .anime(toValue(params))
          .streaming.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCharactersIdFullQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.characters>[0]>,
) {
  return ['characters', '/characters/{id}/full', toValue(params)] as const
}

export function getCharactersIdFullQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.characters>[0]>,
  options?: Parameters<ReturnType<typeof client.characters>['full']['get']>[0],
) {
  return {
    queryKey: computed(() => getCharactersIdFullQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .characters(toValue(params))
        .full.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCharactersIdFull<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.characters>['full']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.characters>['full']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.characters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.characters>['full']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.characters>['full']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCharactersIdFullQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.characters>['full']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCharactersIdFullQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .characters(toValue(params))
          .full.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCharactersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.characters>[0]>,
) {
  return ['characters', '/characters/{id}', toValue(params)] as const
}

export function getCharactersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.characters>[0]>,
  options?: Parameters<ReturnType<typeof client.characters>['get']>[0],
) {
  return {
    queryKey: computed(() => getCharactersIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .characters(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCharactersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.characters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.characters>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.characters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.characters>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.characters>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCharactersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.characters>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCharactersIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .characters(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCharactersIdAnimeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.characters>[0]>,
) {
  return ['characters', '/characters/{id}/anime', toValue(params)] as const
}

export function getCharactersIdAnimeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.characters>[0]>,
  options?: Parameters<ReturnType<typeof client.characters>['anime']['get']>[0],
) {
  return {
    queryKey: computed(() => getCharactersIdAnimeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .characters(toValue(params))
        .anime.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCharactersIdAnime<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.characters>['anime']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.characters>['anime']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.characters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.characters>['anime']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.characters>['anime']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCharactersIdAnimeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.characters>['anime']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCharactersIdAnimeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .characters(toValue(params))
          .anime.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCharactersIdMangaQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.characters>[0]>,
) {
  return ['characters', '/characters/{id}/manga', toValue(params)] as const
}

export function getCharactersIdMangaQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.characters>[0]>,
  options?: Parameters<ReturnType<typeof client.characters>['manga']['get']>[0],
) {
  return {
    queryKey: computed(() => getCharactersIdMangaQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .characters(toValue(params))
        .manga.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCharactersIdManga<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.characters>['manga']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.characters>['manga']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.characters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.characters>['manga']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.characters>['manga']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCharactersIdMangaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.characters>['manga']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCharactersIdMangaQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .characters(toValue(params))
          .manga.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCharactersIdVoicesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.characters>[0]>,
) {
  return ['characters', '/characters/{id}/voices', toValue(params)] as const
}

export function getCharactersIdVoicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.characters>[0]>,
  options?: Parameters<ReturnType<typeof client.characters>['voices']['get']>[0],
) {
  return {
    queryKey: computed(() => getCharactersIdVoicesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .characters(toValue(params))
        .voices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCharactersIdVoices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.characters>['voices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.characters>['voices']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.characters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.characters>['voices']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.characters>['voices']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCharactersIdVoicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.characters>['voices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCharactersIdVoicesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .characters(toValue(params))
          .voices.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCharactersIdPicturesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.characters>[0]>,
) {
  return ['characters', '/characters/{id}/pictures', toValue(params)] as const
}

export function getCharactersIdPicturesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.characters>[0]>,
  options?: Parameters<ReturnType<typeof client.characters>['pictures']['get']>[0],
) {
  return {
    queryKey: computed(() => getCharactersIdPicturesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .characters(toValue(params))
        .pictures.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCharactersIdPictures<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.characters>['pictures']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.characters>['pictures']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.characters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.characters>['pictures']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.characters>['pictures']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCharactersIdPicturesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.characters>['pictures']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCharactersIdPicturesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .characters(toValue(params))
          .pictures.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getClubsIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.clubs>[0]>) {
  return ['clubs', '/clubs/{id}', toValue(params)] as const
}

export function getClubsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clubs>[0]>,
  options?: Parameters<ReturnType<typeof client.clubs>['get']>[0],
) {
  return {
    queryKey: computed(() => getClubsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clubs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useClubsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clubs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clubs>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clubs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clubs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clubs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getClubsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clubs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getClubsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clubs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getClubsIdMembersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.clubs>[0]>,
  options?: Parameters<ReturnType<typeof client.clubs>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['clubs', '/clubs/{id}/members', toValue(params), keyArgs] as const
}

export function getClubsIdMembersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clubs>[0]>,
  options?: Parameters<ReturnType<typeof client.clubs>['members']['get']>[0],
) {
  return {
    queryKey: computed(() => getClubsIdMembersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clubs(toValue(params))
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useClubsIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clubs>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clubs>['members']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clubs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clubs>['members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clubs>['members']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getClubsIdMembersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clubs>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getClubsIdMembersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clubs(toValue(params))
          .members.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getClubsIdStaffQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.clubs>[0]>,
) {
  return ['clubs', '/clubs/{id}/staff', toValue(params)] as const
}

export function getClubsIdStaffQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clubs>[0]>,
  options?: Parameters<ReturnType<typeof client.clubs>['staff']['get']>[0],
) {
  return {
    queryKey: computed(() => getClubsIdStaffQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clubs(toValue(params))
        .staff.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useClubsIdStaff<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clubs>['staff']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clubs>['staff']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clubs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clubs>['staff']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clubs>['staff']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getClubsIdStaffQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clubs>['staff']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getClubsIdStaffQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clubs(toValue(params))
          .staff.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getClubsIdRelationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.clubs>[0]>,
) {
  return ['clubs', '/clubs/{id}/relations', toValue(params)] as const
}

export function getClubsIdRelationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clubs>[0]>,
  options?: Parameters<ReturnType<typeof client.clubs>['relations']['get']>[0],
) {
  return {
    queryKey: computed(() => getClubsIdRelationsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clubs(toValue(params))
        .relations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useClubsIdRelations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clubs>['relations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clubs>['relations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clubs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clubs>['relations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clubs>['relations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getClubsIdRelationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clubs>['relations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getClubsIdRelationsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clubs(toValue(params))
          .relations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGenresAnimeQueryKey(options?: Parameters<typeof client.genres.anime.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['genres', '/genres/anime', keyArgs] as const
}

export function getGenresAnimeQueryOptions(
  options?: Parameters<typeof client.genres.anime.get>[0],
) {
  return {
    queryKey: getGenresAnimeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.genres.anime.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGenresAnime<
  TData = Extract<Awaited<ReturnType<typeof client.genres.anime.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.genres.anime.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.genres.anime.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.genres.anime.get>>, { error: null }>['data'],
          ReturnType<typeof getGenresAnimeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.genres.anime.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGenresAnimeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.genres.anime.get({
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

export function getGenresMangaQueryKey(options?: Parameters<typeof client.genres.manga.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['genres', '/genres/manga', keyArgs] as const
}

export function getGenresMangaQueryOptions(
  options?: Parameters<typeof client.genres.manga.get>[0],
) {
  return {
    queryKey: getGenresMangaQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.genres.manga.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGenresManga<
  TData = Extract<Awaited<ReturnType<typeof client.genres.manga.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.genres.manga.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.genres.manga.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.genres.manga.get>>, { error: null }>['data'],
          ReturnType<typeof getGenresMangaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.genres.manga.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGenresMangaQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.genres.manga.get({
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

export function getMagazinesQueryKey(options?: Parameters<typeof client.magazines.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['magazines', '/magazines', keyArgs] as const
}

export function getMagazinesQueryOptions(options?: Parameters<typeof client.magazines.get>[0]) {
  return {
    queryKey: getMagazinesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.magazines.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMagazines<
  TData = Extract<Awaited<ReturnType<typeof client.magazines.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.magazines.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.magazines.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.magazines.get>>, { error: null }>['data'],
          ReturnType<typeof getMagazinesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.magazines.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMagazinesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.magazines.get({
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

export function getMangaIdFullQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.manga>[0]>,
) {
  return ['manga', '/manga/{id}/full', toValue(params)] as const
}

export function getMangaIdFullQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.manga>[0]>,
  options?: Parameters<ReturnType<typeof client.manga>['full']['get']>[0],
) {
  return {
    queryKey: computed(() => getMangaIdFullQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .manga(toValue(params))
        .full.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMangaIdFull<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.manga>['full']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.manga>['full']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.manga>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.manga>['full']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.manga>['full']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMangaIdFullQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.manga>['full']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMangaIdFullQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .manga(toValue(params))
          .full.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMangaIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.manga>[0]>) {
  return ['manga', '/manga/{id}', toValue(params)] as const
}

export function getMangaIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.manga>[0]>,
  options?: Parameters<ReturnType<typeof client.manga>['get']>[0],
) {
  return {
    queryKey: computed(() => getMangaIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .manga(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMangaId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.manga>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.manga>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.manga>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.manga>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.manga>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMangaIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.manga>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMangaIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .manga(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMangaIdCharactersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.manga>[0]>,
) {
  return ['manga', '/manga/{id}/characters', toValue(params)] as const
}

export function getMangaIdCharactersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.manga>[0]>,
  options?: Parameters<ReturnType<typeof client.manga>['characters']['get']>[0],
) {
  return {
    queryKey: computed(() => getMangaIdCharactersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .manga(toValue(params))
        .characters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMangaIdCharacters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.manga>['characters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.manga>['characters']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.manga>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.manga>['characters']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.manga>['characters']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMangaIdCharactersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.manga>['characters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMangaIdCharactersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .manga(toValue(params))
          .characters.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMangaIdNewsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.manga>[0]>,
  options?: Parameters<ReturnType<typeof client.manga>['news']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['manga', '/manga/{id}/news', toValue(params), keyArgs] as const
}

export function getMangaIdNewsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.manga>[0]>,
  options?: Parameters<ReturnType<typeof client.manga>['news']['get']>[0],
) {
  return {
    queryKey: computed(() => getMangaIdNewsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .manga(toValue(params))
        .news.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMangaIdNews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.manga>['news']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.manga>['news']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.manga>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.manga>['news']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.manga>['news']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMangaIdNewsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.manga>['news']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMangaIdNewsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .manga(toValue(params))
          .news.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMangaIdForumQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.manga>[0]>,
  options?: Parameters<ReturnType<typeof client.manga>['forum']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['manga', '/manga/{id}/forum', toValue(params), keyArgs] as const
}

export function getMangaIdForumQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.manga>[0]>,
  options?: Parameters<ReturnType<typeof client.manga>['forum']['get']>[0],
) {
  return {
    queryKey: computed(() => getMangaIdForumQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .manga(toValue(params))
        .forum.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMangaIdForum<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.manga>['forum']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.manga>['forum']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.manga>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.manga>['forum']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.manga>['forum']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMangaIdForumQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.manga>['forum']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMangaIdForumQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .manga(toValue(params))
          .forum.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMangaIdPicturesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.manga>[0]>,
) {
  return ['manga', '/manga/{id}/pictures', toValue(params)] as const
}

export function getMangaIdPicturesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.manga>[0]>,
  options?: Parameters<ReturnType<typeof client.manga>['pictures']['get']>[0],
) {
  return {
    queryKey: computed(() => getMangaIdPicturesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .manga(toValue(params))
        .pictures.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMangaIdPictures<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.manga>['pictures']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.manga>['pictures']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.manga>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.manga>['pictures']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.manga>['pictures']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMangaIdPicturesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.manga>['pictures']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMangaIdPicturesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .manga(toValue(params))
          .pictures.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMangaIdStatisticsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.manga>[0]>,
) {
  return ['manga', '/manga/{id}/statistics', toValue(params)] as const
}

export function getMangaIdStatisticsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.manga>[0]>,
  options?: Parameters<ReturnType<typeof client.manga>['statistics']['get']>[0],
) {
  return {
    queryKey: computed(() => getMangaIdStatisticsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .manga(toValue(params))
        .statistics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMangaIdStatistics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.manga>['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.manga>['statistics']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.manga>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.manga>['statistics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.manga>['statistics']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMangaIdStatisticsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.manga>['statistics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMangaIdStatisticsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .manga(toValue(params))
          .statistics.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMangaIdMoreinfoQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.manga>[0]>,
) {
  return ['manga', '/manga/{id}/moreinfo', toValue(params)] as const
}

export function getMangaIdMoreinfoQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.manga>[0]>,
  options?: Parameters<ReturnType<typeof client.manga>['moreinfo']['get']>[0],
) {
  return {
    queryKey: computed(() => getMangaIdMoreinfoQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .manga(toValue(params))
        .moreinfo.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMangaIdMoreinfo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.manga>['moreinfo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.manga>['moreinfo']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.manga>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.manga>['moreinfo']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.manga>['moreinfo']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMangaIdMoreinfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.manga>['moreinfo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMangaIdMoreinfoQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .manga(toValue(params))
          .moreinfo.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMangaIdRecommendationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.manga>[0]>,
) {
  return ['manga', '/manga/{id}/recommendations', toValue(params)] as const
}

export function getMangaIdRecommendationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.manga>[0]>,
  options?: Parameters<ReturnType<typeof client.manga>['recommendations']['get']>[0],
) {
  return {
    queryKey: computed(() => getMangaIdRecommendationsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .manga(toValue(params))
        .recommendations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMangaIdRecommendations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.manga>['recommendations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.manga>['recommendations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.manga>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.manga>['recommendations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.manga>['recommendations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMangaIdRecommendationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.manga>['recommendations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMangaIdRecommendationsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .manga(toValue(params))
          .recommendations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMangaIdUserupdatesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.manga>[0]>,
  options?: Parameters<ReturnType<typeof client.manga>['userupdates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['manga', '/manga/{id}/userupdates', toValue(params), keyArgs] as const
}

export function getMangaIdUserupdatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.manga>[0]>,
  options?: Parameters<ReturnType<typeof client.manga>['userupdates']['get']>[0],
) {
  return {
    queryKey: computed(() => getMangaIdUserupdatesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .manga(toValue(params))
        .userupdates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMangaIdUserupdates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.manga>['userupdates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.manga>['userupdates']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.manga>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.manga>['userupdates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.manga>['userupdates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMangaIdUserupdatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.manga>['userupdates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMangaIdUserupdatesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .manga(toValue(params))
          .userupdates.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMangaIdReviewsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.manga>[0]>,
  options?: Parameters<ReturnType<typeof client.manga>['reviews']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['manga', '/manga/{id}/reviews', toValue(params), keyArgs] as const
}

export function getMangaIdReviewsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.manga>[0]>,
  options?: Parameters<ReturnType<typeof client.manga>['reviews']['get']>[0],
) {
  return {
    queryKey: computed(() => getMangaIdReviewsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .manga(toValue(params))
        .reviews.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMangaIdReviews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.manga>['reviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.manga>['reviews']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.manga>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.manga>['reviews']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.manga>['reviews']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMangaIdReviewsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.manga>['reviews']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMangaIdReviewsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .manga(toValue(params))
          .reviews.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMangaIdRelationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.manga>[0]>,
) {
  return ['manga', '/manga/{id}/relations', toValue(params)] as const
}

export function getMangaIdRelationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.manga>[0]>,
  options?: Parameters<ReturnType<typeof client.manga>['relations']['get']>[0],
) {
  return {
    queryKey: computed(() => getMangaIdRelationsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .manga(toValue(params))
        .relations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMangaIdRelations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.manga>['relations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.manga>['relations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.manga>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.manga>['relations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.manga>['relations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMangaIdRelationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.manga>['relations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMangaIdRelationsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .manga(toValue(params))
          .relations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMangaIdExternalQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.manga>[0]>,
) {
  return ['manga', '/manga/{id}/external', toValue(params)] as const
}

export function getMangaIdExternalQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.manga>[0]>,
  options?: Parameters<ReturnType<typeof client.manga>['external']['get']>[0],
) {
  return {
    queryKey: computed(() => getMangaIdExternalQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .manga(toValue(params))
        .external.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMangaIdExternal<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.manga>['external']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.manga>['external']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.manga>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.manga>['external']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.manga>['external']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMangaIdExternalQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.manga>['external']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMangaIdExternalQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .manga(toValue(params))
          .external.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPeopleIdFullQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
) {
  return ['people', '/people/{id}/full', toValue(params)] as const
}

export function getPeopleIdFullQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
  options?: Parameters<ReturnType<typeof client.people>['full']['get']>[0],
) {
  return {
    queryKey: computed(() => getPeopleIdFullQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .people(toValue(params))
        .full.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePeopleIdFull<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people>['full']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people>['full']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people>['full']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people>['full']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPeopleIdFullQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.people>['full']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPeopleIdFullQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .people(toValue(params))
          .full.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPeopleIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>) {
  return ['people', '/people/{id}', toValue(params)] as const
}

export function getPeopleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
  options?: Parameters<ReturnType<typeof client.people>['get']>[0],
) {
  return {
    queryKey: computed(() => getPeopleIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .people(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePeopleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.people>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPeopleIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.people>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPeopleIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .people(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPeopleIdAnimeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
) {
  return ['people', '/people/{id}/anime', toValue(params)] as const
}

export function getPeopleIdAnimeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
  options?: Parameters<ReturnType<typeof client.people>['anime']['get']>[0],
) {
  return {
    queryKey: computed(() => getPeopleIdAnimeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .people(toValue(params))
        .anime.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePeopleIdAnime<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people>['anime']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people>['anime']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people>['anime']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people>['anime']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPeopleIdAnimeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.people>['anime']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPeopleIdAnimeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .people(toValue(params))
          .anime.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPeopleIdVoicesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
) {
  return ['people', '/people/{id}/voices', toValue(params)] as const
}

export function getPeopleIdVoicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
  options?: Parameters<ReturnType<typeof client.people>['voices']['get']>[0],
) {
  return {
    queryKey: computed(() => getPeopleIdVoicesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .people(toValue(params))
        .voices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePeopleIdVoices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people>['voices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people>['voices']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people>['voices']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people>['voices']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPeopleIdVoicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.people>['voices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPeopleIdVoicesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .people(toValue(params))
          .voices.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPeopleIdMangaQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
) {
  return ['people', '/people/{id}/manga', toValue(params)] as const
}

export function getPeopleIdMangaQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
  options?: Parameters<ReturnType<typeof client.people>['manga']['get']>[0],
) {
  return {
    queryKey: computed(() => getPeopleIdMangaQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .people(toValue(params))
        .manga.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePeopleIdManga<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people>['manga']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people>['manga']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people>['manga']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people>['manga']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPeopleIdMangaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.people>['manga']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPeopleIdMangaQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .people(toValue(params))
          .manga.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPeopleIdPicturesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
) {
  return ['people', '/people/{id}/pictures', toValue(params)] as const
}

export function getPeopleIdPicturesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
  options?: Parameters<ReturnType<typeof client.people>['pictures']['get']>[0],
) {
  return {
    queryKey: computed(() => getPeopleIdPicturesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .people(toValue(params))
        .pictures.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePeopleIdPictures<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people>['pictures']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people>['pictures']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people>['pictures']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people>['pictures']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPeopleIdPicturesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.people>['pictures']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPeopleIdPicturesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .people(toValue(params))
          .pictures.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProducersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.producers>[0]>,
) {
  return ['producers', '/producers/{id}', toValue(params)] as const
}

export function getProducersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.producers>[0]>,
  options?: Parameters<ReturnType<typeof client.producers>['get']>[0],
) {
  return {
    queryKey: computed(() => getProducersIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .producers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProducersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.producers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.producers>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.producers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.producers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.producers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProducersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.producers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProducersIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .producers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProducersIdFullQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.producers>[0]>,
) {
  return ['producers', '/producers/{id}/full', toValue(params)] as const
}

export function getProducersIdFullQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.producers>[0]>,
  options?: Parameters<ReturnType<typeof client.producers>['full']['get']>[0],
) {
  return {
    queryKey: computed(() => getProducersIdFullQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .producers(toValue(params))
        .full.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProducersIdFull<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.producers>['full']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.producers>['full']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.producers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.producers>['full']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.producers>['full']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProducersIdFullQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.producers>['full']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProducersIdFullQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .producers(toValue(params))
          .full.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProducersIdExternalQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.producers>[0]>,
) {
  return ['producers', '/producers/{id}/external', toValue(params)] as const
}

export function getProducersIdExternalQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.producers>[0]>,
  options?: Parameters<ReturnType<typeof client.producers>['external']['get']>[0],
) {
  return {
    queryKey: computed(() => getProducersIdExternalQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .producers(toValue(params))
        .external.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProducersIdExternal<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.producers>['external']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.producers>['external']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.producers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.producers>['external']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.producers>['external']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProducersIdExternalQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.producers>['external']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProducersIdExternalQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .producers(toValue(params))
          .external.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRandomAnimeQueryKey() {
  return ['random', '/random/anime'] as const
}

export function getRandomAnimeQueryOptions(
  options?: Parameters<typeof client.random.anime.get>[0],
) {
  return {
    queryKey: getRandomAnimeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.random.anime.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRandomAnime<
  TData = Extract<Awaited<ReturnType<typeof client.random.anime.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.random.anime.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.random.anime.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.random.anime.get>>, { error: null }>['data'],
          ReturnType<typeof getRandomAnimeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.random.anime.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRandomAnimeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.random.anime.get({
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

export function getRandomMangaQueryKey() {
  return ['random', '/random/manga'] as const
}

export function getRandomMangaQueryOptions(
  options?: Parameters<typeof client.random.manga.get>[0],
) {
  return {
    queryKey: getRandomMangaQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.random.manga.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRandomManga<
  TData = Extract<Awaited<ReturnType<typeof client.random.manga.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.random.manga.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.random.manga.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.random.manga.get>>, { error: null }>['data'],
          ReturnType<typeof getRandomMangaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.random.manga.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRandomMangaQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.random.manga.get({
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

export function getRandomCharactersQueryKey() {
  return ['random', '/random/characters'] as const
}

export function getRandomCharactersQueryOptions(
  options?: Parameters<typeof client.random.characters.get>[0],
) {
  return {
    queryKey: getRandomCharactersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.random.characters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRandomCharacters<
  TData = Extract<
    Awaited<ReturnType<typeof client.random.characters.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.random.characters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.random.characters.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.random.characters.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRandomCharactersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.random.characters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRandomCharactersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.random.characters.get({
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

export function getRandomPeopleQueryKey() {
  return ['random', '/random/people'] as const
}

export function getRandomPeopleQueryOptions(
  options?: Parameters<typeof client.random.people.get>[0],
) {
  return {
    queryKey: getRandomPeopleQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.random.people.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRandomPeople<
  TData = Extract<Awaited<ReturnType<typeof client.random.people.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.random.people.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.random.people.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.random.people.get>>, { error: null }>['data'],
          ReturnType<typeof getRandomPeopleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.random.people.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRandomPeopleQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.random.people.get({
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

export function getRandomUsersQueryKey() {
  return ['random', '/random/users'] as const
}

export function getRandomUsersQueryOptions(
  options?: Parameters<typeof client.random.users.get>[0],
) {
  return {
    queryKey: getRandomUsersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.random.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRandomUsers<
  TData = Extract<Awaited<ReturnType<typeof client.random.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.random.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.random.users.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.random.users.get>>, { error: null }>['data'],
          ReturnType<typeof getRandomUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.random.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRandomUsersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.random.users.get({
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

export function getRecommendationsAnimeQueryKey(
  options?: Parameters<typeof client.recommendations.anime.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recommendations', '/recommendations/anime', keyArgs] as const
}

export function getRecommendationsAnimeQueryOptions(
  options?: Parameters<typeof client.recommendations.anime.get>[0],
) {
  return {
    queryKey: getRecommendationsAnimeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.recommendations.anime.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRecommendationsAnime<
  TData = Extract<
    Awaited<ReturnType<typeof client.recommendations.anime.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recommendations.anime.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.recommendations.anime.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.recommendations.anime.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecommendationsAnimeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recommendations.anime.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRecommendationsAnimeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.recommendations.anime.get({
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

export function getRecommendationsMangaQueryKey(
  options?: Parameters<typeof client.recommendations.manga.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recommendations', '/recommendations/manga', keyArgs] as const
}

export function getRecommendationsMangaQueryOptions(
  options?: Parameters<typeof client.recommendations.manga.get>[0],
) {
  return {
    queryKey: getRecommendationsMangaQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.recommendations.manga.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRecommendationsManga<
  TData = Extract<
    Awaited<ReturnType<typeof client.recommendations.manga.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recommendations.manga.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.recommendations.manga.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.recommendations.manga.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecommendationsMangaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recommendations.manga.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRecommendationsMangaQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.recommendations.manga.get({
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

export function getReviewsAnimeQueryKey(options?: Parameters<typeof client.reviews.anime.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reviews', '/reviews/anime', keyArgs] as const
}

export function getReviewsAnimeQueryOptions(
  options?: Parameters<typeof client.reviews.anime.get>[0],
) {
  return {
    queryKey: getReviewsAnimeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.reviews.anime.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReviewsAnime<
  TData = Extract<Awaited<ReturnType<typeof client.reviews.anime.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reviews.anime.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.reviews.anime.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.reviews.anime.get>>, { error: null }>['data'],
          ReturnType<typeof getReviewsAnimeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.reviews.anime.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReviewsAnimeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.reviews.anime.get({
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

export function getReviewsMangaQueryKey(options?: Parameters<typeof client.reviews.manga.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reviews', '/reviews/manga', keyArgs] as const
}

export function getReviewsMangaQueryOptions(
  options?: Parameters<typeof client.reviews.manga.get>[0],
) {
  return {
    queryKey: getReviewsMangaQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.reviews.manga.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReviewsManga<
  TData = Extract<Awaited<ReturnType<typeof client.reviews.manga.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reviews.manga.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.reviews.manga.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.reviews.manga.get>>, { error: null }>['data'],
          ReturnType<typeof getReviewsMangaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.reviews.manga.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReviewsMangaQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.reviews.manga.get({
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

export function getSchedulesQueryKey(options?: Parameters<typeof client.schedules.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedules', '/schedules', keyArgs] as const
}

export function getSchedulesQueryOptions(options?: Parameters<typeof client.schedules.get>[0]) {
  return {
    queryKey: getSchedulesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.schedules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSchedules<
  TData = Extract<Awaited<ReturnType<typeof client.schedules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.schedules.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.schedules.get>>, { error: null }>['data'],
          ReturnType<typeof getSchedulesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.schedules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSchedulesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.schedules.get({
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

export function getAnimeQueryKey(options?: Parameters<typeof client.anime.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['anime', '/anime', keyArgs] as const
}

export function getAnimeQueryOptions(options?: Parameters<typeof client.anime.get>[0]) {
  return {
    queryKey: getAnimeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.anime.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAnime<
  TData = Extract<Awaited<ReturnType<typeof client.anime.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anime.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.anime.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.anime.get>>, { error: null }>['data'],
          ReturnType<typeof getAnimeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anime.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnimeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.anime.get({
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

export function getMangaQueryKey(options?: Parameters<typeof client.manga.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['manga', '/manga', keyArgs] as const
}

export function getMangaQueryOptions(options?: Parameters<typeof client.manga.get>[0]) {
  return {
    queryKey: getMangaQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.manga.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useManga<
  TData = Extract<Awaited<ReturnType<typeof client.manga.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.manga.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.manga.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.manga.get>>, { error: null }>['data'],
          ReturnType<typeof getMangaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.manga.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMangaQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.manga.get({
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

export function getPeopleQueryKey(options?: Parameters<typeof client.people.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['people', '/people', keyArgs] as const
}

export function getPeopleQueryOptions(options?: Parameters<typeof client.people.get>[0]) {
  return {
    queryKey: getPeopleQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.people.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePeople<
  TData = Extract<Awaited<ReturnType<typeof client.people.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.people.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.people.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.people.get>>, { error: null }>['data'],
          ReturnType<typeof getPeopleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.people.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPeopleQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.people.get({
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

export function getCharactersQueryKey(options?: Parameters<typeof client.characters.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['characters', '/characters', keyArgs] as const
}

export function getCharactersQueryOptions(options?: Parameters<typeof client.characters.get>[0]) {
  return {
    queryKey: getCharactersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.characters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCharacters<
  TData = Extract<Awaited<ReturnType<typeof client.characters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.characters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.characters.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.characters.get>>, { error: null }>['data'],
          ReturnType<typeof getCharactersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.characters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCharactersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.characters.get({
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

export function getUsersQueryKey(options?: Parameters<typeof client.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users', keyArgs] as const
}

export function getUsersQueryOptions(options?: Parameters<typeof client.users.get>[0]) {
  return {
    queryKey: getUsersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
          ReturnType<typeof getUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.get({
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

export function getUsersUserbyidIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users.userbyid>[0]>,
) {
  return ['users', '/users/userbyid/{id}', toValue(params)] as const
}

export function getUsersUserbyidIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users.userbyid>[0]>,
  options?: Parameters<ReturnType<typeof client.users.userbyid>['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserbyidIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users
        .userbyid(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserbyidId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users.userbyid>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.userbyid>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users.userbyid>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users.userbyid>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users.userbyid>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserbyidIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users.userbyid>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserbyidIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users
          .userbyid(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getClubsQueryKey(options?: Parameters<typeof client.clubs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['clubs', '/clubs', keyArgs] as const
}

export function getClubsQueryOptions(options?: Parameters<typeof client.clubs.get>[0]) {
  return {
    queryKey: getClubsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.clubs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useClubs<
  TData = Extract<Awaited<ReturnType<typeof client.clubs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clubs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.clubs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.clubs.get>>, { error: null }>['data'],
          ReturnType<typeof getClubsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.clubs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getClubsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.clubs.get({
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

export function getProducersQueryKey(options?: Parameters<typeof client.producers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['producers', '/producers', keyArgs] as const
}

export function getProducersQueryOptions(options?: Parameters<typeof client.producers.get>[0]) {
  return {
    queryKey: getProducersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.producers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProducers<
  TData = Extract<Awaited<ReturnType<typeof client.producers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.producers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.producers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.producers.get>>, { error: null }>['data'],
          ReturnType<typeof getProducersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.producers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProducersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.producers.get({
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

export function getSeasonsNowQueryKey(options?: Parameters<typeof client.seasons.now.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['seasons', '/seasons/now', keyArgs] as const
}

export function getSeasonsNowQueryOptions(options?: Parameters<typeof client.seasons.now.get>[0]) {
  return {
    queryKey: getSeasonsNowQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.seasons.now.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSeasonsNow<
  TData = Extract<Awaited<ReturnType<typeof client.seasons.now.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.seasons.now.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.seasons.now.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.seasons.now.get>>, { error: null }>['data'],
          ReturnType<typeof getSeasonsNowQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.seasons.now.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSeasonsNowQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.seasons.now.get({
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

export function getSeasonsYearSeasonQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.seasons>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.seasons>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.seasons>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'seasons',
    '/seasons/{year}/{season}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getSeasonsYearSeasonQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.seasons>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.seasons>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.seasons>>['get']>[0],
) {
  return {
    queryKey: computed(() => getSeasonsYearSeasonQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .seasons(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSeasonsYearSeason<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.seasons>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.seasons>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.seasons>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.seasons>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.seasons>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.seasons>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSeasonsYearSeasonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.seasons>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSeasonsYearSeasonQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .seasons(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSeasonsQueryKey() {
  return ['seasons', '/seasons'] as const
}

export function getSeasonsQueryOptions(options?: Parameters<typeof client.seasons.get>[0]) {
  return {
    queryKey: getSeasonsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.seasons.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSeasons<
  TData = Extract<Awaited<ReturnType<typeof client.seasons.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.seasons.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.seasons.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.seasons.get>>, { error: null }>['data'],
          ReturnType<typeof getSeasonsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.seasons.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSeasonsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.seasons.get({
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

export function getSeasonsUpcomingQueryKey(
  options?: Parameters<typeof client.seasons.upcoming.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['seasons', '/seasons/upcoming', keyArgs] as const
}

export function getSeasonsUpcomingQueryOptions(
  options?: Parameters<typeof client.seasons.upcoming.get>[0],
) {
  return {
    queryKey: getSeasonsUpcomingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.seasons.upcoming.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSeasonsUpcoming<
  TData = Extract<Awaited<ReturnType<typeof client.seasons.upcoming.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.seasons.upcoming.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.seasons.upcoming.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.seasons.upcoming.get>>, { error: null }>['data'],
          ReturnType<typeof getSeasonsUpcomingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.seasons.upcoming.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSeasonsUpcomingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.seasons.upcoming.get({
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

export function getTopAnimeQueryKey(options?: Parameters<typeof client.top.anime.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['top', '/top/anime', keyArgs] as const
}

export function getTopAnimeQueryOptions(options?: Parameters<typeof client.top.anime.get>[0]) {
  return {
    queryKey: getTopAnimeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.top.anime.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTopAnime<
  TData = Extract<Awaited<ReturnType<typeof client.top.anime.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.top.anime.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.top.anime.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.top.anime.get>>, { error: null }>['data'],
          ReturnType<typeof getTopAnimeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.top.anime.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTopAnimeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.top.anime.get({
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

export function getTopMangaQueryKey(options?: Parameters<typeof client.top.manga.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['top', '/top/manga', keyArgs] as const
}

export function getTopMangaQueryOptions(options?: Parameters<typeof client.top.manga.get>[0]) {
  return {
    queryKey: getTopMangaQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.top.manga.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTopManga<
  TData = Extract<Awaited<ReturnType<typeof client.top.manga.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.top.manga.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.top.manga.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.top.manga.get>>, { error: null }>['data'],
          ReturnType<typeof getTopMangaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.top.manga.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTopMangaQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.top.manga.get({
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

export function getTopPeopleQueryKey(options?: Parameters<typeof client.top.people.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['top', '/top/people', keyArgs] as const
}

export function getTopPeopleQueryOptions(options?: Parameters<typeof client.top.people.get>[0]) {
  return {
    queryKey: getTopPeopleQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.top.people.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTopPeople<
  TData = Extract<Awaited<ReturnType<typeof client.top.people.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.top.people.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.top.people.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.top.people.get>>, { error: null }>['data'],
          ReturnType<typeof getTopPeopleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.top.people.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTopPeopleQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.top.people.get({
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

export function getTopCharactersQueryKey(
  options?: Parameters<typeof client.top.characters.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['top', '/top/characters', keyArgs] as const
}

export function getTopCharactersQueryOptions(
  options?: Parameters<typeof client.top.characters.get>[0],
) {
  return {
    queryKey: getTopCharactersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.top.characters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTopCharacters<
  TData = Extract<Awaited<ReturnType<typeof client.top.characters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.top.characters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.top.characters.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.top.characters.get>>, { error: null }>['data'],
          ReturnType<typeof getTopCharactersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.top.characters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTopCharactersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.top.characters.get({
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

export function getTopReviewsQueryKey(options?: Parameters<typeof client.top.reviews.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['top', '/top/reviews', keyArgs] as const
}

export function getTopReviewsQueryOptions(options?: Parameters<typeof client.top.reviews.get>[0]) {
  return {
    queryKey: getTopReviewsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.top.reviews.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTopReviews<
  TData = Extract<Awaited<ReturnType<typeof client.top.reviews.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.top.reviews.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.top.reviews.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.top.reviews.get>>, { error: null }>['data'],
          ReturnType<typeof getTopReviewsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.top.reviews.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTopReviewsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.top.reviews.get({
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

export function getUsersUsernameFullQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{username}/full', toValue(params)] as const
}

export function getUsersUsernameFullQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['full']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUsernameFullQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .full.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUsernameFull<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['full']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['full']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['full']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['full']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUsernameFullQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['full']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUsernameFullQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .full.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersUsernameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{username}', toValue(params)] as const
}

export function getUsersUsernameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUsernameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUsernameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUsernameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersUsernameStatisticsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{username}/statistics', toValue(params)] as const
}

export function getUsersUsernameStatisticsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['statistics']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUsernameStatisticsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .statistics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUsernameStatistics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['statistics']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['statistics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['statistics']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUsernameStatisticsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['statistics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUsernameStatisticsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .statistics.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersUsernameFavoritesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{username}/favorites', toValue(params)] as const
}

export function getUsersUsernameFavoritesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['favorites']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUsernameFavoritesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .favorites.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUsernameFavorites<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUsernameFavoritesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['favorites']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUsernameFavoritesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .favorites.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersUsernameUserupdatesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{username}/userupdates', toValue(params)] as const
}

export function getUsersUsernameUserupdatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['userupdates']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUsernameUserupdatesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .userupdates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUsernameUserupdates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['userupdates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['userupdates']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['userupdates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['userupdates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUsernameUserupdatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['userupdates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUsernameUserupdatesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .userupdates.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersUsernameAboutQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{username}/about', toValue(params)] as const
}

export function getUsersUsernameAboutQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['about']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUsernameAboutQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .about.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUsernameAbout<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['about']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['about']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['about']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['about']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUsernameAboutQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['about']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUsernameAboutQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .about.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersUsernameHistoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{username}/history', toValue(params), keyArgs] as const
}

export function getUsersUsernameHistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['history']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUsernameHistoryQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .history.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUsernameHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['history']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['history']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['history']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUsernameHistoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUsernameHistoryQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .history.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersUsernameFriendsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['friends']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{username}/friends', toValue(params), keyArgs] as const
}

export function getUsersUsernameFriendsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['friends']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUsernameFriendsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .friends.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUsernameFriends<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['friends']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['friends']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['friends']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['friends']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUsernameFriendsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['friends']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUsernameFriendsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .friends.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersUsernameAnimelistQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['animelist']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{username}/animelist', toValue(params), keyArgs] as const
}

export function getUsersUsernameAnimelistQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['animelist']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUsernameAnimelistQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .animelist.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUsernameAnimelist<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['animelist']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['animelist']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['animelist']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['animelist']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUsernameAnimelistQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['animelist']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUsernameAnimelistQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .animelist.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersUsernameMangalistQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['mangalist']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{username}/mangalist', toValue(params), keyArgs] as const
}

export function getUsersUsernameMangalistQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['mangalist']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUsernameMangalistQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .mangalist.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUsernameMangalist<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['mangalist']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['mangalist']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['mangalist']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['mangalist']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUsernameMangalistQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['mangalist']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUsernameMangalistQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .mangalist.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersUsernameReviewsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['reviews']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{username}/reviews', toValue(params), keyArgs] as const
}

export function getUsersUsernameReviewsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['reviews']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUsernameReviewsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .reviews.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUsernameReviews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['reviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['reviews']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['reviews']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['reviews']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUsernameReviewsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['reviews']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUsernameReviewsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .reviews.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersUsernameRecommendationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['recommendations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{username}/recommendations', toValue(params), keyArgs] as const
}

export function getUsersUsernameRecommendationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['recommendations']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUsernameRecommendationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .recommendations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUsernameRecommendations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['recommendations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['recommendations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['recommendations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['recommendations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUsernameRecommendationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['recommendations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUsernameRecommendationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .recommendations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersUsernameClubsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['clubs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{username}/clubs', toValue(params), keyArgs] as const
}

export function getUsersUsernameClubsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['clubs']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUsernameClubsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .clubs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUsernameClubs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['clubs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['clubs']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['clubs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['clubs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUsernameClubsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['clubs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUsernameClubsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .clubs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersUsernameExternalQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{username}/external', toValue(params)] as const
}

export function getUsersUsernameExternalQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['external']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUsernameExternalQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .external.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUsernameExternal<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['external']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['external']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['external']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['external']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUsernameExternalQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['external']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUsernameExternalQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .external.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWatchEpisodesQueryKey() {
  return ['watch', '/watch/episodes'] as const
}

export function getWatchEpisodesQueryOptions(
  options?: Parameters<typeof client.watch.episodes.get>[0],
) {
  return {
    queryKey: getWatchEpisodesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.watch.episodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWatchEpisodes<
  TData = Extract<Awaited<ReturnType<typeof client.watch.episodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.watch.episodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.watch.episodes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.watch.episodes.get>>, { error: null }>['data'],
          ReturnType<typeof getWatchEpisodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.watch.episodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWatchEpisodesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.watch.episodes.get({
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

export function getWatchEpisodesPopularQueryKey() {
  return ['watch', '/watch/episodes/popular'] as const
}

export function getWatchEpisodesPopularQueryOptions(
  options?: Parameters<typeof client.watch.episodes.popular.get>[0],
) {
  return {
    queryKey: getWatchEpisodesPopularQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.watch.episodes.popular.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWatchEpisodesPopular<
  TData = Extract<
    Awaited<ReturnType<typeof client.watch.episodes.popular.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.watch.episodes.popular.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.watch.episodes.popular.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.watch.episodes.popular.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWatchEpisodesPopularQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.watch.episodes.popular.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWatchEpisodesPopularQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.watch.episodes.popular.get({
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

export function getWatchPromosQueryKey(options?: Parameters<typeof client.watch.promos.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['watch', '/watch/promos', keyArgs] as const
}

export function getWatchPromosQueryOptions(
  options?: Parameters<typeof client.watch.promos.get>[0],
) {
  return {
    queryKey: getWatchPromosQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.watch.promos.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWatchPromos<
  TData = Extract<Awaited<ReturnType<typeof client.watch.promos.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.watch.promos.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.watch.promos.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.watch.promos.get>>, { error: null }>['data'],
          ReturnType<typeof getWatchPromosQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.watch.promos.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWatchPromosQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.watch.promos.get({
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

export function getWatchPromosPopularQueryKey() {
  return ['watch', '/watch/promos/popular'] as const
}

export function getWatchPromosPopularQueryOptions(
  options?: Parameters<typeof client.watch.promos.popular.get>[0],
) {
  return {
    queryKey: getWatchPromosPopularQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.watch.promos.popular.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWatchPromosPopular<
  TData = Extract<
    Awaited<ReturnType<typeof client.watch.promos.popular.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.watch.promos.popular.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.watch.promos.popular.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.watch.promos.popular.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWatchPromosPopularQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.watch.promos.popular.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWatchPromosPopularQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.watch.promos.popular.get({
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
