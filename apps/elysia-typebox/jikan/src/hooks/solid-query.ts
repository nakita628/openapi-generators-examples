import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function getAnimeIdFullQueryKey(params: Parameters<typeof client.anime>[0]) {
  return ['anime', '/anime/{id}/full', params] as const
}

export function getAnimeIdFullQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['full']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['full']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.anime>[0],
  options?: Parameters<ReturnType<typeof client.anime>['full']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.anime>['full']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnimeIdFullQueryKey>
  >({
    queryKey: getAnimeIdFullQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .anime(params)
        .full.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAnimeIdFull<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['full']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['full']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.anime>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['full']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAnimeIdFullQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.anime>['full']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAnimeIdFullQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getAnimeIdQueryKey(params: Parameters<typeof client.anime>[0]) {
  return ['anime', '/anime/{id}', params] as const
}

export function getAnimeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.anime>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.anime>[0],
  options?: Parameters<ReturnType<typeof client.anime>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.anime>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAnimeIdQueryKey>
  >({
    queryKey: getAnimeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .anime(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAnimeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.anime>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.anime>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAnimeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.anime>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAnimeIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getAnimeIdCharactersQueryKey(params: Parameters<typeof client.anime>[0]) {
  return ['anime', '/anime/{id}/characters', params] as const
}

export function getAnimeIdCharactersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['characters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['characters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.anime>[0],
  options?: Parameters<ReturnType<typeof client.anime>['characters']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.anime>['characters']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnimeIdCharactersQueryKey>
  >({
    queryKey: getAnimeIdCharactersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .anime(params)
        .characters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAnimeIdCharacters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['characters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['characters']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.anime>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['characters']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAnimeIdCharactersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.anime>['characters']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAnimeIdCharactersQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getAnimeIdStaffQueryKey(params: Parameters<typeof client.anime>[0]) {
  return ['anime', '/anime/{id}/staff', params] as const
}

export function getAnimeIdStaffQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['staff']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['staff']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.anime>[0],
  options?: Parameters<ReturnType<typeof client.anime>['staff']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.anime>['staff']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnimeIdStaffQueryKey>
  >({
    queryKey: getAnimeIdStaffQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .anime(params)
        .staff.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAnimeIdStaff<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['staff']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['staff']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.anime>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['staff']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAnimeIdStaffQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.anime>['staff']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAnimeIdStaffQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getAnimeIdEpisodesQueryKey(
  params: Parameters<typeof client.anime>[0],
  options?: Parameters<ReturnType<typeof client.anime>['episodes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['anime', '/anime/{id}/episodes', params, keyArgs] as const
}

export function getAnimeIdEpisodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['episodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['episodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.anime>[0],
  options?: Parameters<ReturnType<typeof client.anime>['episodes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.anime>['episodes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnimeIdEpisodesQueryKey>
  >({
    queryKey: getAnimeIdEpisodesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .anime(params)
        .episodes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAnimeIdEpisodes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['episodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['episodes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.anime>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['episodes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAnimeIdEpisodesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.anime>['episodes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAnimeIdEpisodesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getAnimeIdEpisodesEpisodeQueryKey(
  params: Parameters<typeof client.anime>[0],
  params2: Parameters<ReturnType<typeof client.anime>['episodes']>[0],
) {
  return ['anime', '/anime/{id}/episodes/{episode}', params, params2] as const
}

export function getAnimeIdEpisodesEpisodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.anime>['episodes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.anime>['episodes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.anime>[0],
  params2: Parameters<ReturnType<typeof client.anime>['episodes']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.anime>['episodes']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.anime>['episodes']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnimeIdEpisodesEpisodeQueryKey>
  >({
    queryKey: getAnimeIdEpisodesEpisodeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .anime(params)
        .episodes(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAnimeIdEpisodesEpisode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.anime>['episodes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.anime>['episodes']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.anime>[0],
  params2: () => Parameters<ReturnType<typeof client.anime>['episodes']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.anime>['episodes']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAnimeIdEpisodesEpisodeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.anime>['episodes']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAnimeIdEpisodesEpisodeQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAnimeIdNewsQueryKey(
  params: Parameters<typeof client.anime>[0],
  options?: Parameters<ReturnType<typeof client.anime>['news']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['anime', '/anime/{id}/news', params, keyArgs] as const
}

export function getAnimeIdNewsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['news']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['news']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.anime>[0],
  options?: Parameters<ReturnType<typeof client.anime>['news']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.anime>['news']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnimeIdNewsQueryKey>
  >({
    queryKey: getAnimeIdNewsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .anime(params)
        .news.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAnimeIdNews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['news']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['news']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.anime>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['news']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAnimeIdNewsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.anime>['news']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAnimeIdNewsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getAnimeIdForumQueryKey(
  params: Parameters<typeof client.anime>[0],
  options?: Parameters<ReturnType<typeof client.anime>['forum']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['anime', '/anime/{id}/forum', params, keyArgs] as const
}

export function getAnimeIdForumQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['forum']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['forum']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.anime>[0],
  options?: Parameters<ReturnType<typeof client.anime>['forum']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.anime>['forum']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnimeIdForumQueryKey>
  >({
    queryKey: getAnimeIdForumQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .anime(params)
        .forum.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAnimeIdForum<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['forum']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['forum']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.anime>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['forum']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAnimeIdForumQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.anime>['forum']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAnimeIdForumQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getAnimeIdVideosQueryKey(params: Parameters<typeof client.anime>[0]) {
  return ['anime', '/anime/{id}/videos', params] as const
}

export function getAnimeIdVideosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['videos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.anime>[0],
  options?: Parameters<ReturnType<typeof client.anime>['videos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.anime>['videos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnimeIdVideosQueryKey>
  >({
    queryKey: getAnimeIdVideosQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .anime(params)
        .videos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAnimeIdVideos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['videos']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.anime>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['videos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAnimeIdVideosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.anime>['videos']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAnimeIdVideosQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getAnimeIdVideosEpisodesQueryKey(
  params: Parameters<typeof client.anime>[0],
  options?: Parameters<ReturnType<typeof client.anime>['videos']['episodes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['anime', '/anime/{id}/videos/episodes', params, keyArgs] as const
}

export function getAnimeIdVideosEpisodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['videos']['episodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['videos']['episodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.anime>[0],
  options?: Parameters<ReturnType<typeof client.anime>['videos']['episodes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.anime>['videos']['episodes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnimeIdVideosEpisodesQueryKey>
  >({
    queryKey: getAnimeIdVideosEpisodesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .anime(params)
        .videos.episodes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAnimeIdVideosEpisodes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['videos']['episodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['videos']['episodes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.anime>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['videos']['episodes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAnimeIdVideosEpisodesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.anime>['videos']['episodes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAnimeIdVideosEpisodesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAnimeIdPicturesQueryKey(params: Parameters<typeof client.anime>[0]) {
  return ['anime', '/anime/{id}/pictures', params] as const
}

export function getAnimeIdPicturesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['pictures']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['pictures']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.anime>[0],
  options?: Parameters<ReturnType<typeof client.anime>['pictures']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.anime>['pictures']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnimeIdPicturesQueryKey>
  >({
    queryKey: getAnimeIdPicturesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .anime(params)
        .pictures.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAnimeIdPictures<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['pictures']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['pictures']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.anime>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['pictures']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAnimeIdPicturesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.anime>['pictures']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAnimeIdPicturesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getAnimeIdStatisticsQueryKey(params: Parameters<typeof client.anime>[0]) {
  return ['anime', '/anime/{id}/statistics', params] as const
}

export function getAnimeIdStatisticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['statistics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.anime>[0],
  options?: Parameters<ReturnType<typeof client.anime>['statistics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.anime>['statistics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnimeIdStatisticsQueryKey>
  >({
    queryKey: getAnimeIdStatisticsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .anime(params)
        .statistics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAnimeIdStatistics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['statistics']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.anime>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['statistics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAnimeIdStatisticsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.anime>['statistics']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAnimeIdStatisticsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getAnimeIdMoreinfoQueryKey(params: Parameters<typeof client.anime>[0]) {
  return ['anime', '/anime/{id}/moreinfo', params] as const
}

export function getAnimeIdMoreinfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['moreinfo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['moreinfo']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.anime>[0],
  options?: Parameters<ReturnType<typeof client.anime>['moreinfo']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.anime>['moreinfo']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnimeIdMoreinfoQueryKey>
  >({
    queryKey: getAnimeIdMoreinfoQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .anime(params)
        .moreinfo.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAnimeIdMoreinfo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['moreinfo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['moreinfo']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.anime>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['moreinfo']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAnimeIdMoreinfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.anime>['moreinfo']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAnimeIdMoreinfoQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getAnimeIdRecommendationsQueryKey(params: Parameters<typeof client.anime>[0]) {
  return ['anime', '/anime/{id}/recommendations', params] as const
}

export function getAnimeIdRecommendationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['recommendations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['recommendations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.anime>[0],
  options?: Parameters<ReturnType<typeof client.anime>['recommendations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.anime>['recommendations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnimeIdRecommendationsQueryKey>
  >({
    queryKey: getAnimeIdRecommendationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .anime(params)
        .recommendations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAnimeIdRecommendations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['recommendations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['recommendations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.anime>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['recommendations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAnimeIdRecommendationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.anime>['recommendations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAnimeIdRecommendationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAnimeIdUserupdatesQueryKey(
  params: Parameters<typeof client.anime>[0],
  options?: Parameters<ReturnType<typeof client.anime>['userupdates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['anime', '/anime/{id}/userupdates', params, keyArgs] as const
}

export function getAnimeIdUserupdatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['userupdates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['userupdates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.anime>[0],
  options?: Parameters<ReturnType<typeof client.anime>['userupdates']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.anime>['userupdates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnimeIdUserupdatesQueryKey>
  >({
    queryKey: getAnimeIdUserupdatesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .anime(params)
        .userupdates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAnimeIdUserupdates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['userupdates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['userupdates']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.anime>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['userupdates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAnimeIdUserupdatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.anime>['userupdates']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAnimeIdUserupdatesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAnimeIdReviewsQueryKey(
  params: Parameters<typeof client.anime>[0],
  options?: Parameters<ReturnType<typeof client.anime>['reviews']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['anime', '/anime/{id}/reviews', params, keyArgs] as const
}

export function getAnimeIdReviewsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['reviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['reviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.anime>[0],
  options?: Parameters<ReturnType<typeof client.anime>['reviews']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.anime>['reviews']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnimeIdReviewsQueryKey>
  >({
    queryKey: getAnimeIdReviewsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .anime(params)
        .reviews.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAnimeIdReviews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['reviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['reviews']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.anime>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['reviews']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAnimeIdReviewsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.anime>['reviews']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAnimeIdReviewsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getAnimeIdRelationsQueryKey(params: Parameters<typeof client.anime>[0]) {
  return ['anime', '/anime/{id}/relations', params] as const
}

export function getAnimeIdRelationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['relations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['relations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.anime>[0],
  options?: Parameters<ReturnType<typeof client.anime>['relations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.anime>['relations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnimeIdRelationsQueryKey>
  >({
    queryKey: getAnimeIdRelationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .anime(params)
        .relations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAnimeIdRelations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['relations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['relations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.anime>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['relations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAnimeIdRelationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.anime>['relations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAnimeIdRelationsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getAnimeIdThemesQueryKey(params: Parameters<typeof client.anime>[0]) {
  return ['anime', '/anime/{id}/themes', params] as const
}

export function getAnimeIdThemesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['themes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['themes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.anime>[0],
  options?: Parameters<ReturnType<typeof client.anime>['themes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.anime>['themes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnimeIdThemesQueryKey>
  >({
    queryKey: getAnimeIdThemesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .anime(params)
        .themes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAnimeIdThemes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['themes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['themes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.anime>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['themes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAnimeIdThemesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.anime>['themes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAnimeIdThemesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getAnimeIdExternalQueryKey(params: Parameters<typeof client.anime>[0]) {
  return ['anime', '/anime/{id}/external', params] as const
}

export function getAnimeIdExternalQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['external']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['external']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.anime>[0],
  options?: Parameters<ReturnType<typeof client.anime>['external']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.anime>['external']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnimeIdExternalQueryKey>
  >({
    queryKey: getAnimeIdExternalQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .anime(params)
        .external.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAnimeIdExternal<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['external']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['external']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.anime>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['external']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAnimeIdExternalQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.anime>['external']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAnimeIdExternalQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getAnimeIdStreamingQueryKey(params: Parameters<typeof client.anime>[0]) {
  return ['anime', '/anime/{id}/streaming', params] as const
}

export function getAnimeIdStreamingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['streaming']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['streaming']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.anime>[0],
  options?: Parameters<ReturnType<typeof client.anime>['streaming']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.anime>['streaming']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnimeIdStreamingQueryKey>
  >({
    queryKey: getAnimeIdStreamingQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .anime(params)
        .streaming.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAnimeIdStreaming<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anime>['streaming']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anime>['streaming']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.anime>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anime>['streaming']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAnimeIdStreamingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.anime>['streaming']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAnimeIdStreamingQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getCharactersIdFullQueryKey(params: Parameters<typeof client.characters>[0]) {
  return ['characters', '/characters/{id}/full', params] as const
}

export function getCharactersIdFullQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.characters>['full']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.characters>['full']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.characters>[0],
  options?: Parameters<ReturnType<typeof client.characters>['full']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.characters>['full']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCharactersIdFullQueryKey>
  >({
    queryKey: getCharactersIdFullQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .characters(params)
        .full.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCharactersIdFull<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.characters>['full']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.characters>['full']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.characters>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.characters>['full']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCharactersIdFullQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.characters>['full']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCharactersIdFullQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getCharactersIdQueryKey(params: Parameters<typeof client.characters>[0]) {
  return ['characters', '/characters/{id}', params] as const
}

export function getCharactersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.characters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.characters>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.characters>[0],
  options?: Parameters<ReturnType<typeof client.characters>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.characters>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCharactersIdQueryKey>
  >({
    queryKey: getCharactersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .characters(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCharactersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.characters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.characters>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.characters>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.characters>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCharactersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.characters>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCharactersIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getCharactersIdAnimeQueryKey(params: Parameters<typeof client.characters>[0]) {
  return ['characters', '/characters/{id}/anime', params] as const
}

export function getCharactersIdAnimeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.characters>['anime']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.characters>['anime']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.characters>[0],
  options?: Parameters<ReturnType<typeof client.characters>['anime']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.characters>['anime']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCharactersIdAnimeQueryKey>
  >({
    queryKey: getCharactersIdAnimeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .characters(params)
        .anime.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCharactersIdAnime<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.characters>['anime']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.characters>['anime']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.characters>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.characters>['anime']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCharactersIdAnimeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.characters>['anime']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCharactersIdAnimeQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getCharactersIdMangaQueryKey(params: Parameters<typeof client.characters>[0]) {
  return ['characters', '/characters/{id}/manga', params] as const
}

export function getCharactersIdMangaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.characters>['manga']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.characters>['manga']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.characters>[0],
  options?: Parameters<ReturnType<typeof client.characters>['manga']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.characters>['manga']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCharactersIdMangaQueryKey>
  >({
    queryKey: getCharactersIdMangaQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .characters(params)
        .manga.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCharactersIdManga<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.characters>['manga']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.characters>['manga']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.characters>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.characters>['manga']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCharactersIdMangaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.characters>['manga']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCharactersIdMangaQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getCharactersIdVoicesQueryKey(params: Parameters<typeof client.characters>[0]) {
  return ['characters', '/characters/{id}/voices', params] as const
}

export function getCharactersIdVoicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.characters>['voices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.characters>['voices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.characters>[0],
  options?: Parameters<ReturnType<typeof client.characters>['voices']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.characters>['voices']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCharactersIdVoicesQueryKey>
  >({
    queryKey: getCharactersIdVoicesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .characters(params)
        .voices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCharactersIdVoices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.characters>['voices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.characters>['voices']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.characters>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.characters>['voices']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCharactersIdVoicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.characters>['voices']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCharactersIdVoicesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCharactersIdPicturesQueryKey(params: Parameters<typeof client.characters>[0]) {
  return ['characters', '/characters/{id}/pictures', params] as const
}

export function getCharactersIdPicturesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.characters>['pictures']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.characters>['pictures']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.characters>[0],
  options?: Parameters<ReturnType<typeof client.characters>['pictures']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.characters>['pictures']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCharactersIdPicturesQueryKey>
  >({
    queryKey: getCharactersIdPicturesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .characters(params)
        .pictures.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCharactersIdPictures<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.characters>['pictures']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.characters>['pictures']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.characters>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.characters>['pictures']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCharactersIdPicturesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.characters>['pictures']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCharactersIdPicturesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getClubsIdQueryKey(params: Parameters<typeof client.clubs>[0]) {
  return ['clubs', '/clubs/{id}', params] as const
}

export function getClubsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clubs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clubs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.clubs>[0],
  options?: Parameters<ReturnType<typeof client.clubs>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.clubs>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getClubsIdQueryKey>
  >({
    queryKey: getClubsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clubs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createClubsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clubs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clubs>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.clubs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clubs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getClubsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clubs>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getClubsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getClubsIdMembersQueryKey(
  params: Parameters<typeof client.clubs>[0],
  options?: Parameters<ReturnType<typeof client.clubs>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['clubs', '/clubs/{id}/members', params, keyArgs] as const
}

export function getClubsIdMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clubs>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clubs>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clubs>[0],
  options?: Parameters<ReturnType<typeof client.clubs>['members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.clubs>['members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClubsIdMembersQueryKey>
  >({
    queryKey: getClubsIdMembersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clubs(params)
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createClubsIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clubs>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clubs>['members']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.clubs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clubs>['members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getClubsIdMembersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clubs>['members']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getClubsIdMembersQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getClubsIdStaffQueryKey(params: Parameters<typeof client.clubs>[0]) {
  return ['clubs', '/clubs/{id}/staff', params] as const
}

export function getClubsIdStaffQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clubs>['staff']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clubs>['staff']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clubs>[0],
  options?: Parameters<ReturnType<typeof client.clubs>['staff']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.clubs>['staff']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClubsIdStaffQueryKey>
  >({
    queryKey: getClubsIdStaffQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clubs(params)
        .staff.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createClubsIdStaff<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clubs>['staff']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clubs>['staff']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.clubs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clubs>['staff']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getClubsIdStaffQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clubs>['staff']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getClubsIdStaffQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getClubsIdRelationsQueryKey(params: Parameters<typeof client.clubs>[0]) {
  return ['clubs', '/clubs/{id}/relations', params] as const
}

export function getClubsIdRelationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clubs>['relations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clubs>['relations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clubs>[0],
  options?: Parameters<ReturnType<typeof client.clubs>['relations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.clubs>['relations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClubsIdRelationsQueryKey>
  >({
    queryKey: getClubsIdRelationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clubs(params)
        .relations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createClubsIdRelations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clubs>['relations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clubs>['relations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.clubs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clubs>['relations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getClubsIdRelationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clubs>['relations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getClubsIdRelationsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getGenresAnimeQueryKey(options?: Parameters<typeof client.genres.anime.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['genres', '/genres/anime', keyArgs] as const
}

export function getGenresAnimeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.genres.anime.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.genres.anime.get>>['error'], null>,
>(options?: Parameters<typeof client.genres.anime.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.genres.anime.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGenresAnimeQueryKey>
  >({
    queryKey: getGenresAnimeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.genres.anime.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGenresAnime<
  TData = Extract<Awaited<ReturnType<typeof client.genres.anime.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.genres.anime.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.genres.anime.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGenresAnimeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.genres.anime.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGenresAnimeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGenresMangaQueryKey(options?: Parameters<typeof client.genres.manga.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['genres', '/genres/manga', keyArgs] as const
}

export function getGenresMangaQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.genres.manga.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.genres.manga.get>>['error'], null>,
>(options?: Parameters<typeof client.genres.manga.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.genres.manga.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGenresMangaQueryKey>
  >({
    queryKey: getGenresMangaQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.genres.manga.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGenresManga<
  TData = Extract<Awaited<ReturnType<typeof client.genres.manga.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.genres.manga.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.genres.manga.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGenresMangaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.genres.manga.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGenresMangaQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMagazinesQueryKey(options?: Parameters<typeof client.magazines.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['magazines', '/magazines', keyArgs] as const
}

export function getMagazinesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.magazines.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.magazines.get>>['error'], null>,
>(options?: Parameters<typeof client.magazines.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.magazines.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMagazinesQueryKey>
  >({
    queryKey: getMagazinesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.magazines.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMagazines<
  TData = Extract<Awaited<ReturnType<typeof client.magazines.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.magazines.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.magazines.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMagazinesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.magazines.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMagazinesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMangaIdFullQueryKey(params: Parameters<typeof client.manga>[0]) {
  return ['manga', '/manga/{id}/full', params] as const
}

export function getMangaIdFullQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.manga>['full']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.manga>['full']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.manga>[0],
  options?: Parameters<ReturnType<typeof client.manga>['full']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.manga>['full']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMangaIdFullQueryKey>
  >({
    queryKey: getMangaIdFullQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .manga(params)
        .full.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMangaIdFull<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.manga>['full']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.manga>['full']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.manga>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.manga>['full']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMangaIdFullQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.manga>['full']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMangaIdFullQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getMangaIdQueryKey(params: Parameters<typeof client.manga>[0]) {
  return ['manga', '/manga/{id}', params] as const
}

export function getMangaIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.manga>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.manga>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.manga>[0],
  options?: Parameters<ReturnType<typeof client.manga>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.manga>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMangaIdQueryKey>
  >({
    queryKey: getMangaIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .manga(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMangaId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.manga>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.manga>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.manga>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.manga>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMangaIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.manga>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMangaIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getMangaIdCharactersQueryKey(params: Parameters<typeof client.manga>[0]) {
  return ['manga', '/manga/{id}/characters', params] as const
}

export function getMangaIdCharactersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.manga>['characters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.manga>['characters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.manga>[0],
  options?: Parameters<ReturnType<typeof client.manga>['characters']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.manga>['characters']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMangaIdCharactersQueryKey>
  >({
    queryKey: getMangaIdCharactersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .manga(params)
        .characters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMangaIdCharacters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.manga>['characters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.manga>['characters']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.manga>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.manga>['characters']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMangaIdCharactersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.manga>['characters']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMangaIdCharactersQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getMangaIdNewsQueryKey(
  params: Parameters<typeof client.manga>[0],
  options?: Parameters<ReturnType<typeof client.manga>['news']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['manga', '/manga/{id}/news', params, keyArgs] as const
}

export function getMangaIdNewsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.manga>['news']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.manga>['news']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.manga>[0],
  options?: Parameters<ReturnType<typeof client.manga>['news']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.manga>['news']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMangaIdNewsQueryKey>
  >({
    queryKey: getMangaIdNewsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .manga(params)
        .news.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMangaIdNews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.manga>['news']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.manga>['news']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.manga>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.manga>['news']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMangaIdNewsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.manga>['news']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMangaIdNewsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getMangaIdForumQueryKey(
  params: Parameters<typeof client.manga>[0],
  options?: Parameters<ReturnType<typeof client.manga>['forum']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['manga', '/manga/{id}/forum', params, keyArgs] as const
}

export function getMangaIdForumQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.manga>['forum']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.manga>['forum']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.manga>[0],
  options?: Parameters<ReturnType<typeof client.manga>['forum']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.manga>['forum']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMangaIdForumQueryKey>
  >({
    queryKey: getMangaIdForumQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .manga(params)
        .forum.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMangaIdForum<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.manga>['forum']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.manga>['forum']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.manga>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.manga>['forum']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMangaIdForumQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.manga>['forum']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMangaIdForumQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getMangaIdPicturesQueryKey(params: Parameters<typeof client.manga>[0]) {
  return ['manga', '/manga/{id}/pictures', params] as const
}

export function getMangaIdPicturesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.manga>['pictures']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.manga>['pictures']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.manga>[0],
  options?: Parameters<ReturnType<typeof client.manga>['pictures']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.manga>['pictures']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMangaIdPicturesQueryKey>
  >({
    queryKey: getMangaIdPicturesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .manga(params)
        .pictures.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMangaIdPictures<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.manga>['pictures']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.manga>['pictures']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.manga>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.manga>['pictures']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMangaIdPicturesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.manga>['pictures']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMangaIdPicturesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getMangaIdStatisticsQueryKey(params: Parameters<typeof client.manga>[0]) {
  return ['manga', '/manga/{id}/statistics', params] as const
}

export function getMangaIdStatisticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.manga>['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.manga>['statistics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.manga>[0],
  options?: Parameters<ReturnType<typeof client.manga>['statistics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.manga>['statistics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMangaIdStatisticsQueryKey>
  >({
    queryKey: getMangaIdStatisticsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .manga(params)
        .statistics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMangaIdStatistics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.manga>['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.manga>['statistics']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.manga>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.manga>['statistics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMangaIdStatisticsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.manga>['statistics']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMangaIdStatisticsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getMangaIdMoreinfoQueryKey(params: Parameters<typeof client.manga>[0]) {
  return ['manga', '/manga/{id}/moreinfo', params] as const
}

export function getMangaIdMoreinfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.manga>['moreinfo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.manga>['moreinfo']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.manga>[0],
  options?: Parameters<ReturnType<typeof client.manga>['moreinfo']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.manga>['moreinfo']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMangaIdMoreinfoQueryKey>
  >({
    queryKey: getMangaIdMoreinfoQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .manga(params)
        .moreinfo.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMangaIdMoreinfo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.manga>['moreinfo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.manga>['moreinfo']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.manga>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.manga>['moreinfo']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMangaIdMoreinfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.manga>['moreinfo']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMangaIdMoreinfoQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getMangaIdRecommendationsQueryKey(params: Parameters<typeof client.manga>[0]) {
  return ['manga', '/manga/{id}/recommendations', params] as const
}

export function getMangaIdRecommendationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.manga>['recommendations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.manga>['recommendations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.manga>[0],
  options?: Parameters<ReturnType<typeof client.manga>['recommendations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.manga>['recommendations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMangaIdRecommendationsQueryKey>
  >({
    queryKey: getMangaIdRecommendationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .manga(params)
        .recommendations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMangaIdRecommendations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.manga>['recommendations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.manga>['recommendations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.manga>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.manga>['recommendations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMangaIdRecommendationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.manga>['recommendations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMangaIdRecommendationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getMangaIdUserupdatesQueryKey(
  params: Parameters<typeof client.manga>[0],
  options?: Parameters<ReturnType<typeof client.manga>['userupdates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['manga', '/manga/{id}/userupdates', params, keyArgs] as const
}

export function getMangaIdUserupdatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.manga>['userupdates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.manga>['userupdates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.manga>[0],
  options?: Parameters<ReturnType<typeof client.manga>['userupdates']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.manga>['userupdates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMangaIdUserupdatesQueryKey>
  >({
    queryKey: getMangaIdUserupdatesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .manga(params)
        .userupdates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMangaIdUserupdates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.manga>['userupdates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.manga>['userupdates']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.manga>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.manga>['userupdates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMangaIdUserupdatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.manga>['userupdates']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMangaIdUserupdatesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getMangaIdReviewsQueryKey(
  params: Parameters<typeof client.manga>[0],
  options?: Parameters<ReturnType<typeof client.manga>['reviews']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['manga', '/manga/{id}/reviews', params, keyArgs] as const
}

export function getMangaIdReviewsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.manga>['reviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.manga>['reviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.manga>[0],
  options?: Parameters<ReturnType<typeof client.manga>['reviews']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.manga>['reviews']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMangaIdReviewsQueryKey>
  >({
    queryKey: getMangaIdReviewsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .manga(params)
        .reviews.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMangaIdReviews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.manga>['reviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.manga>['reviews']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.manga>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.manga>['reviews']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMangaIdReviewsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.manga>['reviews']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMangaIdReviewsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getMangaIdRelationsQueryKey(params: Parameters<typeof client.manga>[0]) {
  return ['manga', '/manga/{id}/relations', params] as const
}

export function getMangaIdRelationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.manga>['relations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.manga>['relations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.manga>[0],
  options?: Parameters<ReturnType<typeof client.manga>['relations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.manga>['relations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMangaIdRelationsQueryKey>
  >({
    queryKey: getMangaIdRelationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .manga(params)
        .relations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMangaIdRelations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.manga>['relations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.manga>['relations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.manga>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.manga>['relations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMangaIdRelationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.manga>['relations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMangaIdRelationsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getMangaIdExternalQueryKey(params: Parameters<typeof client.manga>[0]) {
  return ['manga', '/manga/{id}/external', params] as const
}

export function getMangaIdExternalQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.manga>['external']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.manga>['external']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.manga>[0],
  options?: Parameters<ReturnType<typeof client.manga>['external']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.manga>['external']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMangaIdExternalQueryKey>
  >({
    queryKey: getMangaIdExternalQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .manga(params)
        .external.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMangaIdExternal<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.manga>['external']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.manga>['external']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.manga>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.manga>['external']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMangaIdExternalQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.manga>['external']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMangaIdExternalQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPeopleIdFullQueryKey(params: Parameters<typeof client.people>[0]) {
  return ['people', '/people/{id}/full', params] as const
}

export function getPeopleIdFullQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people>['full']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people>['full']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.people>[0],
  options?: Parameters<ReturnType<typeof client.people>['full']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.people>['full']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPeopleIdFullQueryKey>
  >({
    queryKey: getPeopleIdFullQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .people(params)
        .full.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPeopleIdFull<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people>['full']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people>['full']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.people>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people>['full']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPeopleIdFullQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.people>['full']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPeopleIdFullQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPeopleIdQueryKey(params: Parameters<typeof client.people>[0]) {
  return ['people', '/people/{id}', params] as const
}

export function getPeopleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.people>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.people>[0],
  options?: Parameters<ReturnType<typeof client.people>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.people>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPeopleIdQueryKey>
  >({
    queryKey: getPeopleIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .people(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPeopleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.people>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.people>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPeopleIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.people>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPeopleIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPeopleIdAnimeQueryKey(params: Parameters<typeof client.people>[0]) {
  return ['people', '/people/{id}/anime', params] as const
}

export function getPeopleIdAnimeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people>['anime']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people>['anime']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.people>[0],
  options?: Parameters<ReturnType<typeof client.people>['anime']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.people>['anime']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPeopleIdAnimeQueryKey>
  >({
    queryKey: getPeopleIdAnimeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .people(params)
        .anime.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPeopleIdAnime<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people>['anime']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people>['anime']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.people>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people>['anime']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPeopleIdAnimeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.people>['anime']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPeopleIdAnimeQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPeopleIdVoicesQueryKey(params: Parameters<typeof client.people>[0]) {
  return ['people', '/people/{id}/voices', params] as const
}

export function getPeopleIdVoicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people>['voices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people>['voices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.people>[0],
  options?: Parameters<ReturnType<typeof client.people>['voices']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.people>['voices']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPeopleIdVoicesQueryKey>
  >({
    queryKey: getPeopleIdVoicesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .people(params)
        .voices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPeopleIdVoices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people>['voices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people>['voices']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.people>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people>['voices']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPeopleIdVoicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.people>['voices']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPeopleIdVoicesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPeopleIdMangaQueryKey(params: Parameters<typeof client.people>[0]) {
  return ['people', '/people/{id}/manga', params] as const
}

export function getPeopleIdMangaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people>['manga']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people>['manga']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.people>[0],
  options?: Parameters<ReturnType<typeof client.people>['manga']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.people>['manga']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPeopleIdMangaQueryKey>
  >({
    queryKey: getPeopleIdMangaQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .people(params)
        .manga.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPeopleIdManga<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people>['manga']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people>['manga']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.people>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people>['manga']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPeopleIdMangaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.people>['manga']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPeopleIdMangaQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPeopleIdPicturesQueryKey(params: Parameters<typeof client.people>[0]) {
  return ['people', '/people/{id}/pictures', params] as const
}

export function getPeopleIdPicturesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people>['pictures']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people>['pictures']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.people>[0],
  options?: Parameters<ReturnType<typeof client.people>['pictures']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.people>['pictures']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPeopleIdPicturesQueryKey>
  >({
    queryKey: getPeopleIdPicturesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .people(params)
        .pictures.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPeopleIdPictures<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people>['pictures']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people>['pictures']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.people>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people>['pictures']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPeopleIdPicturesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.people>['pictures']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPeopleIdPicturesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getProducersIdQueryKey(params: Parameters<typeof client.producers>[0]) {
  return ['producers', '/producers/{id}', params] as const
}

export function getProducersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.producers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.producers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.producers>[0],
  options?: Parameters<ReturnType<typeof client.producers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.producers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProducersIdQueryKey>
  >({
    queryKey: getProducersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .producers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProducersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.producers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.producers>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.producers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.producers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProducersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.producers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProducersIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getProducersIdFullQueryKey(params: Parameters<typeof client.producers>[0]) {
  return ['producers', '/producers/{id}/full', params] as const
}

export function getProducersIdFullQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.producers>['full']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.producers>['full']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.producers>[0],
  options?: Parameters<ReturnType<typeof client.producers>['full']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.producers>['full']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProducersIdFullQueryKey>
  >({
    queryKey: getProducersIdFullQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .producers(params)
        .full.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProducersIdFull<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.producers>['full']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.producers>['full']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.producers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.producers>['full']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProducersIdFullQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.producers>['full']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProducersIdFullQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getProducersIdExternalQueryKey(params: Parameters<typeof client.producers>[0]) {
  return ['producers', '/producers/{id}/external', params] as const
}

export function getProducersIdExternalQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.producers>['external']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.producers>['external']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.producers>[0],
  options?: Parameters<ReturnType<typeof client.producers>['external']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.producers>['external']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProducersIdExternalQueryKey>
  >({
    queryKey: getProducersIdExternalQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .producers(params)
        .external.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProducersIdExternal<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.producers>['external']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.producers>['external']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.producers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.producers>['external']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProducersIdExternalQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.producers>['external']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProducersIdExternalQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getRandomAnimeQueryKey() {
  return ['random', '/random/anime'] as const
}

export function getRandomAnimeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.random.anime.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.random.anime.get>>['error'], null>,
>(options?: Parameters<typeof client.random.anime.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.random.anime.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRandomAnimeQueryKey>
  >({
    queryKey: getRandomAnimeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.random.anime.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRandomAnime<
  TData = Extract<Awaited<ReturnType<typeof client.random.anime.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.random.anime.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.random.anime.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRandomAnimeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.random.anime.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRandomAnimeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRandomMangaQueryKey() {
  return ['random', '/random/manga'] as const
}

export function getRandomMangaQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.random.manga.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.random.manga.get>>['error'], null>,
>(options?: Parameters<typeof client.random.manga.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.random.manga.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRandomMangaQueryKey>
  >({
    queryKey: getRandomMangaQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.random.manga.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRandomManga<
  TData = Extract<Awaited<ReturnType<typeof client.random.manga.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.random.manga.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.random.manga.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRandomMangaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.random.manga.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRandomMangaQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRandomCharactersQueryKey() {
  return ['random', '/random/characters'] as const
}

export function getRandomCharactersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.random.characters.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.random.characters.get>>['error'], null>,
>(options?: Parameters<typeof client.random.characters.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.random.characters.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRandomCharactersQueryKey>
  >({
    queryKey: getRandomCharactersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.random.characters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRandomCharacters<
  TData = Extract<
    Awaited<ReturnType<typeof client.random.characters.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.random.characters.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.random.characters.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRandomCharactersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.random.characters.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRandomCharactersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRandomPeopleQueryKey() {
  return ['random', '/random/people'] as const
}

export function getRandomPeopleQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.random.people.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.random.people.get>>['error'], null>,
>(options?: Parameters<typeof client.random.people.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.random.people.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRandomPeopleQueryKey>
  >({
    queryKey: getRandomPeopleQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.random.people.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRandomPeople<
  TData = Extract<Awaited<ReturnType<typeof client.random.people.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.random.people.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.random.people.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRandomPeopleQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.random.people.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRandomPeopleQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRandomUsersQueryKey() {
  return ['random', '/random/users'] as const
}

export function getRandomUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.random.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.random.users.get>>['error'], null>,
>(options?: Parameters<typeof client.random.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.random.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRandomUsersQueryKey>
  >({
    queryKey: getRandomUsersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.random.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRandomUsers<
  TData = Extract<Awaited<ReturnType<typeof client.random.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.random.users.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.random.users.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRandomUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.random.users.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRandomUsersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRecommendationsAnimeQueryKey(
  options?: Parameters<typeof client.recommendations.anime.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recommendations', '/recommendations/anime', keyArgs] as const
}

export function getRecommendationsAnimeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.recommendations.anime.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recommendations.anime.get>>['error'], null>,
>(options?: Parameters<typeof client.recommendations.anime.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.recommendations.anime.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRecommendationsAnimeQueryKey>
  >({
    queryKey: getRecommendationsAnimeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.recommendations.anime.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRecommendationsAnime<
  TData = Extract<
    Awaited<ReturnType<typeof client.recommendations.anime.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recommendations.anime.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.recommendations.anime.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRecommendationsAnimeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recommendations.anime.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRecommendationsAnimeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRecommendationsMangaQueryKey(
  options?: Parameters<typeof client.recommendations.manga.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recommendations', '/recommendations/manga', keyArgs] as const
}

export function getRecommendationsMangaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.recommendations.manga.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recommendations.manga.get>>['error'], null>,
>(options?: Parameters<typeof client.recommendations.manga.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.recommendations.manga.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRecommendationsMangaQueryKey>
  >({
    queryKey: getRecommendationsMangaQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.recommendations.manga.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRecommendationsManga<
  TData = Extract<
    Awaited<ReturnType<typeof client.recommendations.manga.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recommendations.manga.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.recommendations.manga.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRecommendationsMangaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recommendations.manga.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRecommendationsMangaQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getReviewsAnimeQueryKey(options?: Parameters<typeof client.reviews.anime.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reviews', '/reviews/anime', keyArgs] as const
}

export function getReviewsAnimeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.reviews.anime.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reviews.anime.get>>['error'], null>,
>(options?: Parameters<typeof client.reviews.anime.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.reviews.anime.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReviewsAnimeQueryKey>
  >({
    queryKey: getReviewsAnimeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.reviews.anime.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createReviewsAnime<
  TData = Extract<Awaited<ReturnType<typeof client.reviews.anime.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reviews.anime.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.reviews.anime.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getReviewsAnimeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.reviews.anime.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getReviewsAnimeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getReviewsMangaQueryKey(options?: Parameters<typeof client.reviews.manga.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reviews', '/reviews/manga', keyArgs] as const
}

export function getReviewsMangaQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.reviews.manga.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reviews.manga.get>>['error'], null>,
>(options?: Parameters<typeof client.reviews.manga.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.reviews.manga.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReviewsMangaQueryKey>
  >({
    queryKey: getReviewsMangaQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.reviews.manga.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createReviewsManga<
  TData = Extract<Awaited<ReturnType<typeof client.reviews.manga.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reviews.manga.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.reviews.manga.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getReviewsMangaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.reviews.manga.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getReviewsMangaQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSchedulesQueryKey(options?: Parameters<typeof client.schedules.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedules', '/schedules', keyArgs] as const
}

export function getSchedulesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.schedules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedules.get>>['error'], null>,
>(options?: Parameters<typeof client.schedules.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.schedules.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSchedulesQueryKey>
  >({
    queryKey: getSchedulesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schedules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSchedules<
  TData = Extract<Awaited<ReturnType<typeof client.schedules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedules.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.schedules.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSchedulesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.schedules.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSchedulesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAnimeQueryKey(options?: Parameters<typeof client.anime.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['anime', '/anime', keyArgs] as const
}

export function getAnimeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.anime.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anime.get>>['error'], null>,
>(options?: Parameters<typeof client.anime.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.anime.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAnimeQueryKey>
  >({
    queryKey: getAnimeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.anime.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAnime<
  TData = Extract<Awaited<ReturnType<typeof client.anime.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anime.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.anime.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAnimeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anime.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAnimeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMangaQueryKey(options?: Parameters<typeof client.manga.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['manga', '/manga', keyArgs] as const
}

export function getMangaQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.manga.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.manga.get>>['error'], null>,
>(options?: Parameters<typeof client.manga.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.manga.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMangaQueryKey>
  >({
    queryKey: getMangaQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.manga.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createManga<
  TData = Extract<Awaited<ReturnType<typeof client.manga.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.manga.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.manga.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMangaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.manga.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMangaQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPeopleQueryKey(options?: Parameters<typeof client.people.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['people', '/people', keyArgs] as const
}

export function getPeopleQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.people.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.people.get>>['error'], null>,
>(options?: Parameters<typeof client.people.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.people.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPeopleQueryKey>
  >({
    queryKey: getPeopleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.people.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPeople<
  TData = Extract<Awaited<ReturnType<typeof client.people.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.people.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.people.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPeopleQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.people.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPeopleQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getCharactersQueryKey(options?: Parameters<typeof client.characters.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['characters', '/characters', keyArgs] as const
}

export function getCharactersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.characters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.characters.get>>['error'], null>,
>(options?: Parameters<typeof client.characters.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.characters.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCharactersQueryKey>
  >({
    queryKey: getCharactersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.characters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCharacters<
  TData = Extract<Awaited<ReturnType<typeof client.characters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.characters.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.characters.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCharactersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.characters.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCharactersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getUsersQueryKey(options?: Parameters<typeof client.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users', keyArgs] as const
}

export function getUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options?: Parameters<typeof client.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersQueryKey>
  >({
    queryKey: getUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getUsersUserbyidIdQueryKey(params: Parameters<typeof client.users.userbyid>[0]) {
  return ['users', '/users/userbyid/{id}', params] as const
}

export function getUsersUserbyidIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users.userbyid>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.userbyid>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users.userbyid>[0],
  options?: Parameters<ReturnType<typeof client.users.userbyid>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users.userbyid>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserbyidIdQueryKey>
  >({
    queryKey: getUsersUserbyidIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users
        .userbyid(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserbyidId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users.userbyid>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.userbyid>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users.userbyid>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users.userbyid>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserbyidIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users.userbyid>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersUserbyidIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getClubsQueryKey(options?: Parameters<typeof client.clubs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['clubs', '/clubs', keyArgs] as const
}

export function getClubsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.clubs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clubs.get>>['error'], null>,
>(options?: Parameters<typeof client.clubs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.clubs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getClubsQueryKey>
  >({
    queryKey: getClubsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.clubs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createClubs<
  TData = Extract<Awaited<ReturnType<typeof client.clubs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clubs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.clubs.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getClubsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.clubs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getClubsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getProducersQueryKey(options?: Parameters<typeof client.producers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['producers', '/producers', keyArgs] as const
}

export function getProducersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.producers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.producers.get>>['error'], null>,
>(options?: Parameters<typeof client.producers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.producers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProducersQueryKey>
  >({
    queryKey: getProducersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.producers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createProducers<
  TData = Extract<Awaited<ReturnType<typeof client.producers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.producers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.producers.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getProducersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.producers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProducersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSeasonsNowQueryKey(options?: Parameters<typeof client.seasons.now.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['seasons', '/seasons/now', keyArgs] as const
}

export function getSeasonsNowQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.seasons.now.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.seasons.now.get>>['error'], null>,
>(options?: Parameters<typeof client.seasons.now.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.seasons.now.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSeasonsNowQueryKey>
  >({
    queryKey: getSeasonsNowQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.seasons.now.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSeasonsNow<
  TData = Extract<Awaited<ReturnType<typeof client.seasons.now.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.seasons.now.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.seasons.now.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSeasonsNowQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.seasons.now.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSeasonsNowQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSeasonsYearSeasonQueryKey(
  params: Parameters<typeof client.seasons>[0],
  params2: Parameters<ReturnType<typeof client.seasons>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.seasons>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['seasons', '/seasons/{year}/{season}', params, params2, keyArgs] as const
}

export function getSeasonsYearSeasonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.seasons>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.seasons>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.seasons>[0],
  params2: Parameters<ReturnType<typeof client.seasons>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.seasons>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.seasons>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSeasonsYearSeasonQueryKey>
  >({
    queryKey: getSeasonsYearSeasonQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .seasons(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSeasonsYearSeason<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.seasons>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.seasons>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.seasons>[0],
  params2: () => Parameters<ReturnType<typeof client.seasons>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.seasons>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSeasonsYearSeasonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.seasons>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSeasonsYearSeasonQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSeasonsQueryKey() {
  return ['seasons', '/seasons'] as const
}

export function getSeasonsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.seasons.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.seasons.get>>['error'], null>,
>(options?: Parameters<typeof client.seasons.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.seasons.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSeasonsQueryKey>
  >({
    queryKey: getSeasonsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.seasons.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSeasons<
  TData = Extract<Awaited<ReturnType<typeof client.seasons.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.seasons.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.seasons.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSeasonsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.seasons.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSeasonsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSeasonsUpcomingQueryKey(
  options?: Parameters<typeof client.seasons.upcoming.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['seasons', '/seasons/upcoming', keyArgs] as const
}

export function getSeasonsUpcomingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.seasons.upcoming.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.seasons.upcoming.get>>['error'], null>,
>(options?: Parameters<typeof client.seasons.upcoming.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.seasons.upcoming.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSeasonsUpcomingQueryKey>
  >({
    queryKey: getSeasonsUpcomingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.seasons.upcoming.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSeasonsUpcoming<
  TData = Extract<Awaited<ReturnType<typeof client.seasons.upcoming.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.seasons.upcoming.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.seasons.upcoming.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSeasonsUpcomingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.seasons.upcoming.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSeasonsUpcomingQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTopAnimeQueryKey(options?: Parameters<typeof client.top.anime.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['top', '/top/anime', keyArgs] as const
}

export function getTopAnimeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.top.anime.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.top.anime.get>>['error'], null>,
>(options?: Parameters<typeof client.top.anime.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.top.anime.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTopAnimeQueryKey>
  >({
    queryKey: getTopAnimeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.top.anime.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTopAnime<
  TData = Extract<Awaited<ReturnType<typeof client.top.anime.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.top.anime.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.top.anime.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTopAnimeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.top.anime.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTopAnimeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTopMangaQueryKey(options?: Parameters<typeof client.top.manga.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['top', '/top/manga', keyArgs] as const
}

export function getTopMangaQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.top.manga.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.top.manga.get>>['error'], null>,
>(options?: Parameters<typeof client.top.manga.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.top.manga.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTopMangaQueryKey>
  >({
    queryKey: getTopMangaQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.top.manga.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTopManga<
  TData = Extract<Awaited<ReturnType<typeof client.top.manga.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.top.manga.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.top.manga.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTopMangaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.top.manga.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTopMangaQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTopPeopleQueryKey(options?: Parameters<typeof client.top.people.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['top', '/top/people', keyArgs] as const
}

export function getTopPeopleQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.top.people.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.top.people.get>>['error'], null>,
>(options?: Parameters<typeof client.top.people.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.top.people.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTopPeopleQueryKey>
  >({
    queryKey: getTopPeopleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.top.people.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTopPeople<
  TData = Extract<Awaited<ReturnType<typeof client.top.people.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.top.people.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.top.people.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTopPeopleQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.top.people.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTopPeopleQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTopCharactersQueryKey(
  options?: Parameters<typeof client.top.characters.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['top', '/top/characters', keyArgs] as const
}

export function getTopCharactersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.top.characters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.top.characters.get>>['error'], null>,
>(options?: Parameters<typeof client.top.characters.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.top.characters.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTopCharactersQueryKey>
  >({
    queryKey: getTopCharactersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.top.characters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTopCharacters<
  TData = Extract<Awaited<ReturnType<typeof client.top.characters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.top.characters.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.top.characters.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTopCharactersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.top.characters.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTopCharactersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTopReviewsQueryKey(options?: Parameters<typeof client.top.reviews.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['top', '/top/reviews', keyArgs] as const
}

export function getTopReviewsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.top.reviews.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.top.reviews.get>>['error'], null>,
>(options?: Parameters<typeof client.top.reviews.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.top.reviews.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTopReviewsQueryKey>
  >({
    queryKey: getTopReviewsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.top.reviews.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTopReviews<
  TData = Extract<Awaited<ReturnType<typeof client.top.reviews.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.top.reviews.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.top.reviews.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTopReviewsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.top.reviews.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTopReviewsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getUsersUsernameFullQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{username}/full', params] as const
}

export function getUsersUsernameFullQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['full']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['full']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['full']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['full']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUsernameFullQueryKey>
  >({
    queryKey: getUsersUsernameFullQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .full.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUsernameFull<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['full']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['full']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['full']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUsernameFullQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['full']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersUsernameFullQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getUsersUsernameQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{username}', params] as const
}

export function getUsersUsernameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUsernameQueryKey>
  >({
    queryKey: getUsersUsernameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUsernameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersUsernameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getUsersUsernameStatisticsQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{username}/statistics', params] as const
}

export function getUsersUsernameStatisticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['statistics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['statistics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['statistics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUsernameStatisticsQueryKey>
  >({
    queryKey: getUsersUsernameStatisticsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .statistics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUsernameStatistics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['statistics']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['statistics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUsernameStatisticsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['statistics']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUsernameStatisticsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUsersUsernameFavoritesQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{username}/favorites', params] as const
}

export function getUsersUsernameFavoritesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['favorites']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUsernameFavoritesQueryKey>
  >({
    queryKey: getUsersUsernameFavoritesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .favorites.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUsernameFavorites<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUsernameFavoritesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['favorites']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUsernameFavoritesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUsersUsernameUserupdatesQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{username}/userupdates', params] as const
}

export function getUsersUsernameUserupdatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['userupdates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['userupdates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['userupdates']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['userupdates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUsernameUserupdatesQueryKey>
  >({
    queryKey: getUsersUsernameUserupdatesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .userupdates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUsernameUserupdates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['userupdates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['userupdates']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['userupdates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUsernameUserupdatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['userupdates']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUsernameUserupdatesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUsersUsernameAboutQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{username}/about', params] as const
}

export function getUsersUsernameAboutQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['about']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['about']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['about']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['about']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUsernameAboutQueryKey>
  >({
    queryKey: getUsersUsernameAboutQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .about.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUsernameAbout<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['about']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['about']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['about']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUsernameAboutQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['about']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUsernameAboutQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUsersUsernameHistoryQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{username}/history', params, keyArgs] as const
}

export function getUsersUsernameHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['history']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['history']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUsernameHistoryQueryKey>
  >({
    queryKey: getUsersUsernameHistoryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .history.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUsernameHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['history']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['history']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUsernameHistoryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['history']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUsernameHistoryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUsersUsernameFriendsQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['friends']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{username}/friends', params, keyArgs] as const
}

export function getUsersUsernameFriendsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['friends']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['friends']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['friends']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['friends']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUsernameFriendsQueryKey>
  >({
    queryKey: getUsersUsernameFriendsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .friends.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUsernameFriends<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['friends']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['friends']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['friends']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUsernameFriendsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['friends']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUsernameFriendsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUsersUsernameAnimelistQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['animelist']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{username}/animelist', params, keyArgs] as const
}

export function getUsersUsernameAnimelistQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['animelist']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['animelist']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['animelist']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['animelist']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUsernameAnimelistQueryKey>
  >({
    queryKey: getUsersUsernameAnimelistQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .animelist.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUsernameAnimelist<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['animelist']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['animelist']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['animelist']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUsernameAnimelistQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['animelist']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUsernameAnimelistQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUsersUsernameMangalistQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['mangalist']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{username}/mangalist', params, keyArgs] as const
}

export function getUsersUsernameMangalistQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['mangalist']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['mangalist']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['mangalist']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['mangalist']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUsernameMangalistQueryKey>
  >({
    queryKey: getUsersUsernameMangalistQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .mangalist.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUsernameMangalist<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['mangalist']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['mangalist']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['mangalist']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUsernameMangalistQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['mangalist']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUsernameMangalistQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUsersUsernameReviewsQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['reviews']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{username}/reviews', params, keyArgs] as const
}

export function getUsersUsernameReviewsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['reviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['reviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['reviews']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['reviews']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUsernameReviewsQueryKey>
  >({
    queryKey: getUsersUsernameReviewsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .reviews.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUsernameReviews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['reviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['reviews']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['reviews']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUsernameReviewsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['reviews']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUsernameReviewsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUsersUsernameRecommendationsQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['recommendations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{username}/recommendations', params, keyArgs] as const
}

export function getUsersUsernameRecommendationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['recommendations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['recommendations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['recommendations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['recommendations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUsernameRecommendationsQueryKey>
  >({
    queryKey: getUsersUsernameRecommendationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .recommendations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUsernameRecommendations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['recommendations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['recommendations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['recommendations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUsernameRecommendationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['recommendations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUsernameRecommendationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUsersUsernameClubsQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['clubs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{username}/clubs', params, keyArgs] as const
}

export function getUsersUsernameClubsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['clubs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['clubs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['clubs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['clubs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUsernameClubsQueryKey>
  >({
    queryKey: getUsersUsernameClubsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .clubs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUsernameClubs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['clubs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['clubs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['clubs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUsernameClubsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['clubs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUsernameClubsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUsersUsernameExternalQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{username}/external', params] as const
}

export function getUsersUsernameExternalQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['external']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['external']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['external']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['external']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUsernameExternalQueryKey>
  >({
    queryKey: getUsersUsernameExternalQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .external.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUsernameExternal<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['external']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['external']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['external']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUsernameExternalQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['external']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUsernameExternalQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getWatchEpisodesQueryKey() {
  return ['watch', '/watch/episodes'] as const
}

export function getWatchEpisodesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.watch.episodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.watch.episodes.get>>['error'], null>,
>(options?: Parameters<typeof client.watch.episodes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.watch.episodes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWatchEpisodesQueryKey>
  >({
    queryKey: getWatchEpisodesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.watch.episodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWatchEpisodes<
  TData = Extract<Awaited<ReturnType<typeof client.watch.episodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.watch.episodes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.watch.episodes.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getWatchEpisodesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.watch.episodes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWatchEpisodesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getWatchEpisodesPopularQueryKey() {
  return ['watch', '/watch/episodes/popular'] as const
}

export function getWatchEpisodesPopularQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.watch.episodes.popular.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.watch.episodes.popular.get>>['error'], null>,
>(options?: Parameters<typeof client.watch.episodes.popular.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.watch.episodes.popular.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWatchEpisodesPopularQueryKey>
  >({
    queryKey: getWatchEpisodesPopularQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.watch.episodes.popular.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWatchEpisodesPopular<
  TData = Extract<
    Awaited<ReturnType<typeof client.watch.episodes.popular.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.watch.episodes.popular.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.watch.episodes.popular.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWatchEpisodesPopularQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.watch.episodes.popular.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWatchEpisodesPopularQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getWatchPromosQueryKey(options?: Parameters<typeof client.watch.promos.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['watch', '/watch/promos', keyArgs] as const
}

export function getWatchPromosQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.watch.promos.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.watch.promos.get>>['error'], null>,
>(options?: Parameters<typeof client.watch.promos.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.watch.promos.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWatchPromosQueryKey>
  >({
    queryKey: getWatchPromosQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.watch.promos.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWatchPromos<
  TData = Extract<Awaited<ReturnType<typeof client.watch.promos.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.watch.promos.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.watch.promos.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getWatchPromosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.watch.promos.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWatchPromosQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getWatchPromosPopularQueryKey() {
  return ['watch', '/watch/promos/popular'] as const
}

export function getWatchPromosPopularQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.watch.promos.popular.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.watch.promos.popular.get>>['error'], null>,
>(options?: Parameters<typeof client.watch.promos.popular.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.watch.promos.popular.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWatchPromosPopularQueryKey>
  >({
    queryKey: getWatchPromosPopularQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.watch.promos.popular.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWatchPromosPopular<
  TData = Extract<
    Awaited<ReturnType<typeof client.watch.promos.popular.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.watch.promos.popular.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.watch.promos.popular.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWatchPromosPopularQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.watch.promos.popular.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWatchPromosPopularQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
