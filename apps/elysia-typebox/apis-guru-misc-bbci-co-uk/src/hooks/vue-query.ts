import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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
  params: MaybeRefOrGetter<Parameters<typeof client.atoz>[0]>,
  options: Parameters<ReturnType<typeof client.atoz>['programmes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['atoz', '/atoz/{letter}/programmes', toValue(params), keyArgs] as const
}

export function getAtozLetterProgrammesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.atoz>[0]>,
  options: Parameters<ReturnType<typeof client.atoz>['programmes']['get']>[0],
) {
  return {
    queryKey: computed(() => getAtozLetterProgrammesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .atoz(toValue(params))
        .programmes.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAtozLetterProgrammes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.atoz>['programmes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.atoz>['programmes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.atoz>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.atoz>['programmes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.atoz>['programmes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAtozLetterProgrammesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.atoz>['programmes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAtozLetterProgrammesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .atoz(toValue(params))
          .programmes.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCategoriesQueryKey(options: Parameters<typeof client.categories.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['categories', '/categories', keyArgs] as const
}

export function getCategoriesQueryOptions(options: Parameters<typeof client.categories.get>[0]) {
  return {
    queryKey: getCategoriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.categories.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCategories<
  TData = Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
          ReturnType<typeof getCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCategoriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.categories.get({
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

export function getCategoriesCategoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.categories>[0]>,
  options: Parameters<ReturnType<typeof client.categories>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['categories', '/categories/{category}', toValue(params), keyArgs] as const
}

export function getCategoriesCategoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.categories>[0]>,
  options: Parameters<ReturnType<typeof client.categories>['get']>[0],
) {
  return {
    queryKey: computed(() => getCategoriesCategoryQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .categories(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCategoriesCategory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.categories>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCategoriesCategoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.categories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCategoriesCategoryQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .categories(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCategoriesCategoryEpisodesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.categories>[0]>,
  options: Parameters<ReturnType<typeof client.categories>['episodes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['categories', '/categories/{category}/episodes', toValue(params), keyArgs] as const
}

export function getCategoriesCategoryEpisodesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.categories>[0]>,
  options: Parameters<ReturnType<typeof client.categories>['episodes']['get']>[0],
) {
  return {
    queryKey: computed(() => getCategoriesCategoryEpisodesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .categories(toValue(params))
        .episodes.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCategoriesCategoryEpisodes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['episodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.categories>['episodes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.categories>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.categories>['episodes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.categories>['episodes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCategoriesCategoryEpisodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.categories>['episodes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCategoriesCategoryEpisodesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .categories(toValue(params))
          .episodes.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCategoriesCategoryHighlightsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.categories>[0]>,
  options: Parameters<ReturnType<typeof client.categories>['highlights']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['categories', '/categories/{category}/highlights', toValue(params), keyArgs] as const
}

export function getCategoriesCategoryHighlightsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.categories>[0]>,
  options: Parameters<ReturnType<typeof client.categories>['highlights']['get']>[0],
) {
  return {
    queryKey: computed(() => getCategoriesCategoryHighlightsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .categories(toValue(params))
        .highlights.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCategoriesCategoryHighlights<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['highlights']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.categories>['highlights']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.categories>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.categories>['highlights']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.categories>['highlights']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCategoriesCategoryHighlightsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.categories>['highlights']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCategoriesCategoryHighlightsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .categories(toValue(params))
          .highlights.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCategoriesCategoryProgrammesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.categories>[0]>,
  options: Parameters<ReturnType<typeof client.categories>['programmes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['categories', '/categories/{category}/programmes', toValue(params), keyArgs] as const
}

export function getCategoriesCategoryProgrammesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.categories>[0]>,
  options: Parameters<ReturnType<typeof client.categories>['programmes']['get']>[0],
) {
  return {
    queryKey: computed(() => getCategoriesCategoryProgrammesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .categories(toValue(params))
        .programmes.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCategoriesCategoryProgrammes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['programmes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.categories>['programmes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.categories>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.categories>['programmes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.categories>['programmes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCategoriesCategoryProgrammesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.categories>['programmes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCategoriesCategoryProgrammesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .categories(toValue(params))
          .programmes.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getChannelsQueryKey(options: Parameters<typeof client.channels.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels', keyArgs] as const
}

export function getChannelsQueryOptions(options: Parameters<typeof client.channels.get>[0]) {
  return {
    queryKey: getChannelsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.channels.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useChannels<
  TData = Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channels.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
          ReturnType<typeof getChannelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.channels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getChannelsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.channels.get({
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

export function getChannelsChannelBroadcastsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  options: Parameters<ReturnType<typeof client.channels>['broadcasts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels/{channel}/broadcasts', toValue(params), keyArgs] as const
}

export function getChannelsChannelBroadcastsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  options: Parameters<ReturnType<typeof client.channels>['broadcasts']['get']>[0],
) {
  return {
    queryKey: computed(() => getChannelsChannelBroadcastsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .channels(toValue(params))
        .broadcasts.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useChannelsChannelBroadcasts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['broadcasts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['broadcasts']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.channels>['broadcasts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.channels>['broadcasts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChannelsChannelBroadcastsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.channels>['broadcasts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getChannelsChannelBroadcastsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .channels(toValue(params))
          .broadcasts.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getChannelsChannelHighlightsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  options: Parameters<ReturnType<typeof client.channels>['highlights']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels/{channel}/highlights', toValue(params), keyArgs] as const
}

export function getChannelsChannelHighlightsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  options: Parameters<ReturnType<typeof client.channels>['highlights']['get']>[0],
) {
  return {
    queryKey: computed(() => getChannelsChannelHighlightsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .channels(toValue(params))
        .highlights.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useChannelsChannelHighlights<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['highlights']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['highlights']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.channels>['highlights']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.channels>['highlights']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChannelsChannelHighlightsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.channels>['highlights']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getChannelsChannelHighlightsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .channels(toValue(params))
          .highlights.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getChannelsChannelProgrammesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  options: Parameters<ReturnType<typeof client.channels>['programmes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels/{channel}/programmes', toValue(params), keyArgs] as const
}

export function getChannelsChannelProgrammesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  options: Parameters<ReturnType<typeof client.channels>['programmes']['get']>[0],
) {
  return {
    queryKey: computed(() => getChannelsChannelProgrammesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .channels(toValue(params))
        .programmes.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useChannelsChannelProgrammes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['programmes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['programmes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.channels>['programmes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.channels>['programmes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChannelsChannelProgrammesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.channels>['programmes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getChannelsChannelProgrammesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .channels(toValue(params))
          .programmes.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getChannelsChannelScheduleDateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channels>['schedule']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.channels>['schedule']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'channels',
    '/channels/{channel}/schedule/{date}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getChannelsChannelScheduleDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channels>['schedule']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.channels>['schedule']>['get']>[0],
) {
  return {
    queryKey: computed(() => getChannelsChannelScheduleDateQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .channels(toValue(params))
        .schedule(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useChannelsChannelScheduleDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['schedule']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['schedule']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channels>['schedule']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['schedule']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['schedule']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChannelsChannelScheduleDateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.channels>['schedule']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getChannelsChannelScheduleDateQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .channels(toValue(params))
          .schedule(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getClipsPidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.clips>[0]>,
  options: Parameters<ReturnType<typeof client.clips>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['clips', '/clips/{pid}', toValue(params), keyArgs] as const
}

export function getClipsPidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clips>[0]>,
  options: Parameters<ReturnType<typeof client.clips>['get']>[0],
) {
  return {
    queryKey: computed(() => getClipsPidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clips(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useClipsPid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clips>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clips>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clips>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clips>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clips>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getClipsPidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.clips>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getClipsPidQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clips(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEpisodesPidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.episodes>[0]>,
  options: Parameters<ReturnType<typeof client.episodes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['episodes', '/episodes/{pid}', toValue(params), keyArgs] as const
}

export function getEpisodesPidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.episodes>[0]>,
  options: Parameters<ReturnType<typeof client.episodes>['get']>[0],
) {
  return {
    queryKey: computed(() => getEpisodesPidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .episodes(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEpisodesPid<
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
          ReturnType<typeof getEpisodesPidQueryKey>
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
      queryKey: computed(() => getEpisodesPidQueryKey(params, clientOptions)),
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

export function getEpisodesPidNextQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.episodes>[0]>,
  options: Parameters<ReturnType<typeof client.episodes>['next']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['episodes', '/episodes/{pid}/next', toValue(params), keyArgs] as const
}

export function getEpisodesPidNextQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.episodes>[0]>,
  options: Parameters<ReturnType<typeof client.episodes>['next']['get']>[0],
) {
  return {
    queryKey: computed(() => getEpisodesPidNextQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .episodes(toValue(params))
        .next.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEpisodesPidNext<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.episodes>['next']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.episodes>['next']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.episodes>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.episodes>['next']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.episodes>['next']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEpisodesPidNextQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.episodes>['next']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEpisodesPidNextQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .episodes(toValue(params))
          .next.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEpisodesPidPostrollsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.episodes>[0]>,
  options: Parameters<ReturnType<typeof client.episodes>['postrolls']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['episodes', '/episodes/{pid}/postrolls', toValue(params), keyArgs] as const
}

export function getEpisodesPidPostrollsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.episodes>[0]>,
  options: Parameters<ReturnType<typeof client.episodes>['postrolls']['get']>[0],
) {
  return {
    queryKey: computed(() => getEpisodesPidPostrollsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .episodes(toValue(params))
        .postrolls.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEpisodesPidPostrolls<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.episodes>['postrolls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.episodes>['postrolls']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.episodes>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.episodes>['postrolls']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.episodes>['postrolls']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEpisodesPidPostrollsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.episodes>['postrolls']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEpisodesPidPostrollsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .episodes(toValue(params))
          .postrolls.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEpisodesPidPrerollsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.episodes>[0]>,
  options: Parameters<ReturnType<typeof client.episodes>['prerolls']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['episodes', '/episodes/{pid}/prerolls', toValue(params), keyArgs] as const
}

export function getEpisodesPidPrerollsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.episodes>[0]>,
  options: Parameters<ReturnType<typeof client.episodes>['prerolls']['get']>[0],
) {
  return {
    queryKey: computed(() => getEpisodesPidPrerollsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .episodes(toValue(params))
        .prerolls.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEpisodesPidPrerolls<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.episodes>['prerolls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.episodes>['prerolls']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.episodes>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.episodes>['prerolls']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.episodes>['prerolls']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEpisodesPidPrerollsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.episodes>['prerolls']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEpisodesPidPrerollsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .episodes(toValue(params))
          .prerolls.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEpisodesPidRecommendationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.episodes>[0]>,
  options: Parameters<ReturnType<typeof client.episodes>['recommendations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['episodes', '/episodes/{pid}/recommendations', toValue(params), keyArgs] as const
}

export function getEpisodesPidRecommendationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.episodes>[0]>,
  options: Parameters<ReturnType<typeof client.episodes>['recommendations']['get']>[0],
) {
  return {
    queryKey: computed(() => getEpisodesPidRecommendationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .episodes(toValue(params))
        .recommendations.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEpisodesPidRecommendations<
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
          ReturnType<typeof getEpisodesPidRecommendationsQueryKey>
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
      queryKey: computed(() => getEpisodesPidRecommendationsQueryKey(params, clientOptions)),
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

export function getGroupsPopularEpisodesQueryKey(
  options: Parameters<typeof client.groups.popular.episodes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/popular/episodes', keyArgs] as const
}

export function getGroupsPopularEpisodesQueryOptions(
  options: Parameters<typeof client.groups.popular.episodes.get>[0],
) {
  return {
    queryKey: getGroupsPopularEpisodesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.groups.popular.episodes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGroupsPopularEpisodes<
  TData = Extract<
    Awaited<ReturnType<typeof client.groups.popular.episodes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.popular.episodes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.groups.popular.episodes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.groups.popular.episodes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupsPopularEpisodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.groups.popular.episodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGroupsPopularEpisodesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.groups.popular.episodes.get({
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

export function getGroupsPidEpisodesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options: Parameters<ReturnType<typeof client.groups>['episodes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{pid}/episodes', toValue(params), keyArgs] as const
}

export function getGroupsPidEpisodesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options: Parameters<ReturnType<typeof client.groups>['episodes']['get']>[0],
) {
  return {
    queryKey: computed(() => getGroupsPidEpisodesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .groups(toValue(params))
        .episodes.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGroupsPidEpisodes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['episodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['episodes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['episodes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['episodes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupsPidEpisodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.groups>['episodes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGroupsPidEpisodesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .groups(toValue(params))
          .episodes.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHomeHighlightsQueryKey(
  options: Parameters<typeof client.home.highlights.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['home', '/home/highlights', keyArgs] as const
}

export function getHomeHighlightsQueryOptions(
  options: Parameters<typeof client.home.highlights.get>[0],
) {
  return {
    queryKey: getHomeHighlightsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.home.highlights.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHomeHighlights<
  TData = Extract<Awaited<ReturnType<typeof client.home.highlights.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.home.highlights.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.home.highlights.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.home.highlights.get>>, { error: null }>['data'],
          ReturnType<typeof getHomeHighlightsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.home.highlights.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHomeHighlightsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.home.highlights.get({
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

export function getProgrammesPidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.programmes>[0]>,
  options: Parameters<ReturnType<typeof client.programmes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['programmes', '/programmes/{pid}', toValue(params), keyArgs] as const
}

export function getProgrammesPidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.programmes>[0]>,
  options: Parameters<ReturnType<typeof client.programmes>['get']>[0],
) {
  return {
    queryKey: computed(() => getProgrammesPidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .programmes(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProgrammesPid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.programmes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.programmes>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.programmes>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.programmes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.programmes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProgrammesPidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.programmes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProgrammesPidQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .programmes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProgrammesPidEpisodesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.programmes>[0]>,
  options: Parameters<ReturnType<typeof client.programmes>['episodes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['programmes', '/programmes/{pid}/episodes', toValue(params), keyArgs] as const
}

export function getProgrammesPidEpisodesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.programmes>[0]>,
  options: Parameters<ReturnType<typeof client.programmes>['episodes']['get']>[0],
) {
  return {
    queryKey: computed(() => getProgrammesPidEpisodesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .programmes(toValue(params))
        .episodes.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProgrammesPidEpisodes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.programmes>['episodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.programmes>['episodes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.programmes>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.programmes>['episodes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.programmes>['episodes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProgrammesPidEpisodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.programmes>['episodes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProgrammesPidEpisodesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .programmes(toValue(params))
          .episodes.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRegionsQueryKey(options: Parameters<typeof client.regions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['regions', '/regions', keyArgs] as const
}

export function getRegionsQueryOptions(options: Parameters<typeof client.regions.get>[0]) {
  return {
    queryKey: getRegionsQueryKey(options),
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
      queryKey: getRegionsQueryKey(clientOptions),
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

export function getSchemaIblJsonQueryKey() {
  return ['schema', '/schema/ibl.json'] as const
}

export function getSchemaIblJsonQueryOptions(
  options?: Parameters<(typeof client.schema)['ibl.json']['get']>[0],
) {
  return {
    queryKey: getSchemaIblJsonQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.schema['ibl.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSchemaIblJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.schema)['ibl.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.schema)['ibl.json']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.schema)['ibl.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.schema)['ibl.json']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSchemaIblJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.schema)['ibl.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSchemaIblJsonQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.schema['ibl.json'].get({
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

export function getSearchSuggestQueryKey(
  options: Parameters<(typeof client)['search-suggest']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search-suggest', '/search-suggest', keyArgs] as const
}

export function getSearchSuggestQueryOptions(
  options: Parameters<(typeof client)['search-suggest']['get']>[0],
) {
  return {
    queryKey: getSearchSuggestQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['search-suggest'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchSuggest<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['search-suggest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['search-suggest']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['search-suggest']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['search-suggest']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSearchSuggestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['search-suggest']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchSuggestQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['search-suggest'].get({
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

export function getStatusQueryKey() {
  return ['status', '/status'] as const
}

export function getStatusQueryOptions(options?: Parameters<typeof client.status.get>[0]) {
  return {
    queryKey: getStatusQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStatus<
  TData = Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
          ReturnType<typeof getStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatusQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.status.get({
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

export function getUserPurchasesQueryKey(options: Parameters<typeof client.user.purchases.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/purchases', keyArgs] as const
}

export function getUserPurchasesQueryOptions(
  options: Parameters<typeof client.user.purchases.get>[0],
) {
  return {
    queryKey: getUserPurchasesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.user.purchases.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUserPurchases<
  TData = Extract<Awaited<ReturnType<typeof client.user.purchases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.purchases.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.user.purchases.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.user.purchases.get>>, { error: null }>['data'],
          ReturnType<typeof getUserPurchasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.user.purchases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUserPurchasesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.user.purchases.get({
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

export function getUserRecommendationsQueryKey(
  options: Parameters<typeof client.user.recommendations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/recommendations', keyArgs] as const
}

export function getUserRecommendationsQueryOptions(
  options: Parameters<typeof client.user.recommendations.get>[0],
) {
  return {
    queryKey: getUserRecommendationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.user.recommendations.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUserRecommendations<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.recommendations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.recommendations.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.user.recommendations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.user.recommendations.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserRecommendationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.user.recommendations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUserRecommendationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.user.recommendations.get({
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

export function getUserWatchingQueryKey(options: Parameters<typeof client.user.watching.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/watching', keyArgs] as const
}

export function getUserWatchingQueryOptions(
  options: Parameters<typeof client.user.watching.get>[0],
) {
  return {
    queryKey: getUserWatchingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.user.watching.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUserWatching<
  TData = Extract<Awaited<ReturnType<typeof client.user.watching.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.watching.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.user.watching.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.user.watching.get>>, { error: null }>['data'],
          ReturnType<typeof getUserWatchingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.user.watching.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUserWatchingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.user.watching.get({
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
