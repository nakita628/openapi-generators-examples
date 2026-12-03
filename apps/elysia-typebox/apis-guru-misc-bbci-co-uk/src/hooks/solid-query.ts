import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getAtozKey() {
  return ['atoz'] as const
}

export function getCategoriesKey() {
  return ['categories'] as const
}

export function getChannelsKey() {
  return ['channels'] as const
}

export function getClipsKey() {
  return ['clips'] as const
}

export function getEpisodesKey() {
  return ['episodes'] as const
}

export function getGroupsKey() {
  return ['groups'] as const
}

export function getHomeKey() {
  return ['home'] as const
}

export function getProgrammesKey() {
  return ['programmes'] as const
}

export function getRegionsKey() {
  return ['regions'] as const
}

export function getSchemaKey() {
  return ['schema'] as const
}

export function getSearchKey() {
  return ['search'] as const
}

export function getSearchSuggestKey() {
  return ['search-suggest'] as const
}

export function getStatusKey() {
  return ['status'] as const
}

export function getUserKey() {
  return ['user'] as const
}

export function getAtozLetterProgrammesQueryKey(
  params: Parameters<typeof client.atoz>[0],
  options: Parameters<ReturnType<typeof client.atoz>['programmes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['atoz', '/atoz/{letter}/programmes', params, keyArgs] as const
}

export function getAtozLetterProgrammesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.atoz>['programmes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.atoz>['programmes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.atoz>[0],
  options: Parameters<ReturnType<typeof client.atoz>['programmes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.atoz>['programmes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAtozLetterProgrammesQueryKey>
  >({
    queryKey: getAtozLetterProgrammesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .atoz(params)
        .programmes.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAtozLetterProgrammes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.atoz>['programmes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.atoz>['programmes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.atoz>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.atoz>['programmes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAtozLetterProgrammesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.atoz>['programmes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAtozLetterProgrammesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCategoriesQueryKey(options: Parameters<typeof client.categories.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['categories', '/categories', keyArgs] as const
}

export function getCategoriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.get>>['error'], null>,
>(options: Parameters<typeof client.categories.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCategoriesQueryKey>
  >({
    queryKey: getCategoriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.categories.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCategories<
  TData = Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCategoriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.categories.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCategoriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getCategoriesCategoryQueryKey(
  params: Parameters<typeof client.categories>[0],
  options: Parameters<ReturnType<typeof client.categories>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['categories', '/categories/{category}', params, keyArgs] as const
}

export function getCategoriesCategoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.categories>[0],
  options: Parameters<ReturnType<typeof client.categories>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCategoriesCategoryQueryKey>
  >({
    queryKey: getCategoriesCategoryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .categories(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCategoriesCategory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.categories>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCategoriesCategoryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.categories>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCategoriesCategoryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCategoriesCategoryEpisodesQueryKey(
  params: Parameters<typeof client.categories>[0],
  options: Parameters<ReturnType<typeof client.categories>['episodes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['categories', '/categories/{category}/episodes', params, keyArgs] as const
}

export function getCategoriesCategoryEpisodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['episodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.categories>['episodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.categories>[0],
  options: Parameters<ReturnType<typeof client.categories>['episodes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.categories>['episodes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCategoriesCategoryEpisodesQueryKey>
  >({
    queryKey: getCategoriesCategoryEpisodesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .categories(params)
        .episodes.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCategoriesCategoryEpisodes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['episodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.categories>['episodes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.categories>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.categories>['episodes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCategoriesCategoryEpisodesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.categories>['episodes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCategoriesCategoryEpisodesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCategoriesCategoryHighlightsQueryKey(
  params: Parameters<typeof client.categories>[0],
  options: Parameters<ReturnType<typeof client.categories>['highlights']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['categories', '/categories/{category}/highlights', params, keyArgs] as const
}

export function getCategoriesCategoryHighlightsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['highlights']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.categories>['highlights']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.categories>[0],
  options: Parameters<ReturnType<typeof client.categories>['highlights']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.categories>['highlights']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCategoriesCategoryHighlightsQueryKey>
  >({
    queryKey: getCategoriesCategoryHighlightsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .categories(params)
        .highlights.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCategoriesCategoryHighlights<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['highlights']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.categories>['highlights']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.categories>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.categories>['highlights']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCategoriesCategoryHighlightsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.categories>['highlights']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCategoriesCategoryHighlightsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCategoriesCategoryProgrammesQueryKey(
  params: Parameters<typeof client.categories>[0],
  options: Parameters<ReturnType<typeof client.categories>['programmes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['categories', '/categories/{category}/programmes', params, keyArgs] as const
}

export function getCategoriesCategoryProgrammesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['programmes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.categories>['programmes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.categories>[0],
  options: Parameters<ReturnType<typeof client.categories>['programmes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.categories>['programmes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCategoriesCategoryProgrammesQueryKey>
  >({
    queryKey: getCategoriesCategoryProgrammesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .categories(params)
        .programmes.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCategoriesCategoryProgrammes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['programmes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.categories>['programmes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.categories>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.categories>['programmes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCategoriesCategoryProgrammesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.categories>['programmes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCategoriesCategoryProgrammesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getChannelsQueryKey(options: Parameters<typeof client.channels.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels', keyArgs] as const
}

export function getChannelsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channels.get>>['error'], null>,
>(options: Parameters<typeof client.channels.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsQueryKey>
  >({
    queryKey: getChannelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.channels.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createChannels<
  TData = Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channels.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getChannelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.channels.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getChannelsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getChannelsChannelBroadcastsQueryKey(
  params: Parameters<typeof client.channels>[0],
  options: Parameters<ReturnType<typeof client.channels>['broadcasts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels/{channel}/broadcasts', params, keyArgs] as const
}

export function getChannelsChannelBroadcastsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['broadcasts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['broadcasts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options: Parameters<ReturnType<typeof client.channels>['broadcasts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['broadcasts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsChannelBroadcastsQueryKey>
  >({
    queryKey: getChannelsChannelBroadcastsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .channels(params)
        .broadcasts.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createChannelsChannelBroadcasts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['broadcasts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['broadcasts']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.channels>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.channels>['broadcasts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChannelsChannelBroadcastsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.channels>['broadcasts']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getChannelsChannelBroadcastsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getChannelsChannelHighlightsQueryKey(
  params: Parameters<typeof client.channels>[0],
  options: Parameters<ReturnType<typeof client.channels>['highlights']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels/{channel}/highlights', params, keyArgs] as const
}

export function getChannelsChannelHighlightsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['highlights']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['highlights']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options: Parameters<ReturnType<typeof client.channels>['highlights']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['highlights']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsChannelHighlightsQueryKey>
  >({
    queryKey: getChannelsChannelHighlightsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .channels(params)
        .highlights.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createChannelsChannelHighlights<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['highlights']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['highlights']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.channels>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.channels>['highlights']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChannelsChannelHighlightsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.channels>['highlights']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getChannelsChannelHighlightsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getChannelsChannelProgrammesQueryKey(
  params: Parameters<typeof client.channels>[0],
  options: Parameters<ReturnType<typeof client.channels>['programmes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels/{channel}/programmes', params, keyArgs] as const
}

export function getChannelsChannelProgrammesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['programmes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['programmes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options: Parameters<ReturnType<typeof client.channels>['programmes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['programmes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsChannelProgrammesQueryKey>
  >({
    queryKey: getChannelsChannelProgrammesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .channels(params)
        .programmes.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createChannelsChannelProgrammes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['programmes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['programmes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.channels>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.channels>['programmes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChannelsChannelProgrammesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.channels>['programmes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getChannelsChannelProgrammesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getChannelsChannelScheduleDateQueryKey(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['schedule']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.channels>['schedule']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels/{channel}/schedule/{date}', params, params2, keyArgs] as const
}

export function getChannelsChannelScheduleDateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['schedule']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['schedule']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['schedule']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.channels>['schedule']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['schedule']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsChannelScheduleDateQueryKey>
  >({
    queryKey: getChannelsChannelScheduleDateQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .channels(params)
        .schedule(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createChannelsChannelScheduleDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['schedule']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['schedule']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.channels>[0],
  params2: () => Parameters<ReturnType<typeof client.channels>['schedule']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['schedule']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChannelsChannelScheduleDateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.channels>['schedule']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getChannelsChannelScheduleDateQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getClipsPidQueryKey(
  params: Parameters<typeof client.clips>[0],
  options: Parameters<ReturnType<typeof client.clips>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['clips', '/clips/{pid}', params, keyArgs] as const
}

export function getClipsPidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clips>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clips>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.clips>[0],
  options: Parameters<ReturnType<typeof client.clips>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.clips>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getClipsPidQueryKey>
  >({
    queryKey: getClipsPidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clips(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createClipsPid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clips>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clips>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.clips>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clips>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getClipsPidQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.clips>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getClipsPidQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getEpisodesPidQueryKey(
  params: Parameters<typeof client.episodes>[0],
  options: Parameters<ReturnType<typeof client.episodes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['episodes', '/episodes/{pid}', params, keyArgs] as const
}

export function getEpisodesPidQueryOptions<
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
    ReturnType<typeof getEpisodesPidQueryKey>
  >({
    queryKey: getEpisodesPidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .episodes(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEpisodesPid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.episodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.episodes>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.episodes>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.episodes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEpisodesPidQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.episodes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getEpisodesPidQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getEpisodesPidNextQueryKey(
  params: Parameters<typeof client.episodes>[0],
  options: Parameters<ReturnType<typeof client.episodes>['next']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['episodes', '/episodes/{pid}/next', params, keyArgs] as const
}

export function getEpisodesPidNextQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.episodes>['next']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.episodes>['next']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.episodes>[0],
  options: Parameters<ReturnType<typeof client.episodes>['next']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.episodes>['next']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEpisodesPidNextQueryKey>
  >({
    queryKey: getEpisodesPidNextQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .episodes(params)
        .next.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEpisodesPidNext<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.episodes>['next']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.episodes>['next']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.episodes>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.episodes>['next']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEpisodesPidNextQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.episodes>['next']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getEpisodesPidNextQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getEpisodesPidPostrollsQueryKey(
  params: Parameters<typeof client.episodes>[0],
  options: Parameters<ReturnType<typeof client.episodes>['postrolls']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['episodes', '/episodes/{pid}/postrolls', params, keyArgs] as const
}

export function getEpisodesPidPostrollsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.episodes>['postrolls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.episodes>['postrolls']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.episodes>[0],
  options: Parameters<ReturnType<typeof client.episodes>['postrolls']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.episodes>['postrolls']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEpisodesPidPostrollsQueryKey>
  >({
    queryKey: getEpisodesPidPostrollsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .episodes(params)
        .postrolls.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEpisodesPidPostrolls<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.episodes>['postrolls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.episodes>['postrolls']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.episodes>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.episodes>['postrolls']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEpisodesPidPostrollsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.episodes>['postrolls']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getEpisodesPidPostrollsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getEpisodesPidPrerollsQueryKey(
  params: Parameters<typeof client.episodes>[0],
  options: Parameters<ReturnType<typeof client.episodes>['prerolls']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['episodes', '/episodes/{pid}/prerolls', params, keyArgs] as const
}

export function getEpisodesPidPrerollsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.episodes>['prerolls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.episodes>['prerolls']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.episodes>[0],
  options: Parameters<ReturnType<typeof client.episodes>['prerolls']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.episodes>['prerolls']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEpisodesPidPrerollsQueryKey>
  >({
    queryKey: getEpisodesPidPrerollsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .episodes(params)
        .prerolls.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEpisodesPidPrerolls<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.episodes>['prerolls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.episodes>['prerolls']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.episodes>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.episodes>['prerolls']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEpisodesPidPrerollsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.episodes>['prerolls']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getEpisodesPidPrerollsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getEpisodesPidRecommendationsQueryKey(
  params: Parameters<typeof client.episodes>[0],
  options: Parameters<ReturnType<typeof client.episodes>['recommendations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['episodes', '/episodes/{pid}/recommendations', params, keyArgs] as const
}

export function getEpisodesPidRecommendationsQueryOptions<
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
    ReturnType<typeof getEpisodesPidRecommendationsQueryKey>
  >({
    queryKey: getEpisodesPidRecommendationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .episodes(params)
        .recommendations.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEpisodesPidRecommendations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.episodes>['recommendations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.episodes>['recommendations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.episodes>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.episodes>['recommendations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEpisodesPidRecommendationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.episodes>['recommendations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getEpisodesPidRecommendationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getGroupsPopularEpisodesQueryKey(
  options: Parameters<typeof client.groups.popular.episodes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/popular/episodes', keyArgs] as const
}

export function getGroupsPopularEpisodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.groups.popular.episodes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.popular.episodes.get>>['error'], null>,
>(options: Parameters<typeof client.groups.popular.episodes.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.groups.popular.episodes.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsPopularEpisodesQueryKey>
  >({
    queryKey: getGroupsPopularEpisodesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.groups.popular.episodes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGroupsPopularEpisodes<
  TData = Extract<
    Awaited<ReturnType<typeof client.groups.popular.episodes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.popular.episodes.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.groups.popular.episodes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGroupsPopularEpisodesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.groups.popular.episodes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGroupsPopularEpisodesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGroupsPidEpisodesQueryKey(
  params: Parameters<typeof client.groups>[0],
  options: Parameters<ReturnType<typeof client.groups>['episodes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{pid}/episodes', params, keyArgs] as const
}

export function getGroupsPidEpisodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['episodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['episodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options: Parameters<ReturnType<typeof client.groups>['episodes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['episodes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsPidEpisodesQueryKey>
  >({
    queryKey: getGroupsPidEpisodesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .episodes.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGroupsPidEpisodes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['episodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['episodes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.groups>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['episodes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGroupsPidEpisodesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.groups>['episodes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGroupsPidEpisodesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getHomeHighlightsQueryKey(
  options: Parameters<typeof client.home.highlights.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['home', '/home/highlights', keyArgs] as const
}

export function getHomeHighlightsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.home.highlights.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.home.highlights.get>>['error'], null>,
>(options: Parameters<typeof client.home.highlights.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.home.highlights.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHomeHighlightsQueryKey>
  >({
    queryKey: getHomeHighlightsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.home.highlights.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHomeHighlights<
  TData = Extract<Awaited<ReturnType<typeof client.home.highlights.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.home.highlights.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.home.highlights.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHomeHighlightsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.home.highlights.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getHomeHighlightsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getProgrammesPidQueryKey(
  params: Parameters<typeof client.programmes>[0],
  options: Parameters<ReturnType<typeof client.programmes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['programmes', '/programmes/{pid}', params, keyArgs] as const
}

export function getProgrammesPidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.programmes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.programmes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.programmes>[0],
  options: Parameters<ReturnType<typeof client.programmes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.programmes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProgrammesPidQueryKey>
  >({
    queryKey: getProgrammesPidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .programmes(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProgrammesPid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.programmes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.programmes>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.programmes>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.programmes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProgrammesPidQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.programmes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getProgrammesPidQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getProgrammesPidEpisodesQueryKey(
  params: Parameters<typeof client.programmes>[0],
  options: Parameters<ReturnType<typeof client.programmes>['episodes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['programmes', '/programmes/{pid}/episodes', params, keyArgs] as const
}

export function getProgrammesPidEpisodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.programmes>['episodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.programmes>['episodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.programmes>[0],
  options: Parameters<ReturnType<typeof client.programmes>['episodes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.programmes>['episodes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProgrammesPidEpisodesQueryKey>
  >({
    queryKey: getProgrammesPidEpisodesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .programmes(params)
        .episodes.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProgrammesPidEpisodes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.programmes>['episodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.programmes>['episodes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.programmes>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.programmes>['episodes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProgrammesPidEpisodesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.programmes>['episodes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getProgrammesPidEpisodesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getRegionsQueryKey(options: Parameters<typeof client.regions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['regions', '/regions', keyArgs] as const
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
    queryKey: getRegionsQueryKey(options),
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

export function createRegions<
  TData = Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.regions.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRegionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.regions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getRegionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSchemaIblJsonQueryKey() {
  return ['schema', '/schema/ibl.json'] as const
}

export function getSchemaIblJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.schema)['ibl.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.schema)['ibl.json']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.schema)['ibl.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.schema)['ibl.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSchemaIblJsonQueryKey>
  >({
    queryKey: getSchemaIblJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schema['ibl.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSchemaIblJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.schema)['ibl.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.schema)['ibl.json']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.schema)['ibl.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSchemaIblJsonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.schema)['ibl.json']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSchemaIblJsonQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSearch<
  TData = Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSearchSuggestQueryKey(
  options: Parameters<(typeof client)['search-suggest']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search-suggest', '/search-suggest', keyArgs] as const
}

export function getSearchSuggestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['search-suggest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['search-suggest']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['search-suggest']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['search-suggest']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchSuggestQueryKey>
  >({
    queryKey: getSearchSuggestQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['search-suggest'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSearchSuggest<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['search-suggest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['search-suggest']['get']>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['search-suggest']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSearchSuggestQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['search-suggest']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSearchSuggestQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getStatusQueryKey() {
  return ['status', '/status'] as const
}

export function getStatusQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.get>>['error'], null>,
>(options?: Parameters<typeof client.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatusQueryKey>
  >({
    queryKey: getStatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStatus<
  TData = Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStatusQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getUserPurchasesQueryKey(options: Parameters<typeof client.user.purchases.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/purchases', keyArgs] as const
}

export function getUserPurchasesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.user.purchases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.purchases.get>>['error'], null>,
>(options: Parameters<typeof client.user.purchases.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user.purchases.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserPurchasesQueryKey>
  >({
    queryKey: getUserPurchasesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.purchases.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUserPurchases<
  TData = Extract<Awaited<ReturnType<typeof client.user.purchases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.purchases.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.user.purchases.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUserPurchasesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.user.purchases.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getUserPurchasesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getUserRecommendationsQueryKey(
  options: Parameters<typeof client.user.recommendations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/recommendations', keyArgs] as const
}

export function getUserRecommendationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.recommendations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.recommendations.get>>['error'], null>,
>(options: Parameters<typeof client.user.recommendations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user.recommendations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserRecommendationsQueryKey>
  >({
    queryKey: getUserRecommendationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.recommendations.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUserRecommendations<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.recommendations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.recommendations.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.user.recommendations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUserRecommendationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.user.recommendations.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getUserRecommendationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getUserWatchingQueryKey(options: Parameters<typeof client.user.watching.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/watching', keyArgs] as const
}

export function getUserWatchingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.user.watching.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.watching.get>>['error'], null>,
>(options: Parameters<typeof client.user.watching.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user.watching.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserWatchingQueryKey>
  >({
    queryKey: getUserWatchingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.watching.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUserWatching<
  TData = Extract<Awaited<ReturnType<typeof client.user.watching.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.watching.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.user.watching.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUserWatchingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.user.watching.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getUserWatchingQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
