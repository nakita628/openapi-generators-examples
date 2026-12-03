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

export function getApiKey() {
  return ['api'] as const
}

export function getApiV2PodcastsCategoriesQueryKey() {
  return ['api', '/api/v2/podcasts/categories'] as const
}

export function getApiV2PodcastsCategoriesQueryOptions(
  options?: Parameters<typeof client.api.v2.podcasts.categories.get>[0],
) {
  return {
    queryKey: getApiV2PodcastsCategoriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.podcasts.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2PodcastsCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.podcasts.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.podcasts.categories.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.podcasts.categories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.podcasts.categories.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2PodcastsCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.podcasts.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2PodcastsCategoriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.podcasts.categories.get({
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

export function getApiV2PodcastsCountriesQueryKey() {
  return ['api', '/api/v2/podcasts/countries'] as const
}

export function getApiV2PodcastsCountriesQueryOptions(
  options?: Parameters<typeof client.api.v2.podcasts.countries.get>[0],
) {
  return {
    queryKey: getApiV2PodcastsCountriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.podcasts.countries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2PodcastsCountries<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.podcasts.countries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.podcasts.countries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.podcasts.countries.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.podcasts.countries.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2PodcastsCountriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.podcasts.countries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2PodcastsCountriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.podcasts.countries.get({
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

export function getPostApiV2PodcastsCreateMutationKey() {
  return ['api', '/api/v2/podcasts/create', 'POST'] as const
}

export function getPostApiV2PodcastsCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.podcasts.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.podcasts.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.podcasts.create.post>[0]
      options?: Parameters<typeof client.api.v2.podcasts.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2PodcastsCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.podcasts.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2PodcastsCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.podcasts.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.podcasts.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.podcasts.create.post>[0]
            options?: Parameters<typeof client.api.v2.podcasts.create.post>[1]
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
  const mutationDefaults = getPostApiV2PodcastsCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2PodcastsLanguagesQueryKey() {
  return ['api', '/api/v2/podcasts/languages'] as const
}

export function getApiV2PodcastsLanguagesQueryOptions(
  options?: Parameters<typeof client.api.v2.podcasts.languages.get>[0],
) {
  return {
    queryKey: getApiV2PodcastsLanguagesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.podcasts.languages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2PodcastsLanguages<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.podcasts.languages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.podcasts.languages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.podcasts.languages.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.podcasts.languages.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2PodcastsLanguagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.podcasts.languages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2PodcastsLanguagesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.podcasts.languages.get({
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

export function getPostApiV2PodcastsSearchMutationKey() {
  return ['api', '/api/v2/podcasts/search', 'POST'] as const
}

export function getPostApiV2PodcastsSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.podcasts.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.podcasts.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.podcasts.search.post>[0]
      options?: Parameters<typeof client.api.v2.podcasts.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2PodcastsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.podcasts.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2PodcastsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.podcasts.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.podcasts.search.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.podcasts.search.post>[0]
            options?: Parameters<typeof client.api.v2.podcasts.search.post>[1]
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
  const mutationDefaults = getPostApiV2PodcastsSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2PodcastsPodcastKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.podcasts>[0]>,
) {
  return ['api', '/api/v2/podcasts/{podcastKey}', toValue(params)] as const
}

export function getApiV2PodcastsPodcastKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.podcasts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.podcasts>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2PodcastsPodcastKeyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .podcasts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2PodcastsPodcastKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.podcasts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.podcasts>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.podcasts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.podcasts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.podcasts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2PodcastsPodcastKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.podcasts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2PodcastsPodcastKeyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .podcasts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV2PodcastsPodcastKeyMutationKey() {
  return ['api', '/api/v2/podcasts/{podcastKey}', 'PUT'] as const
}

export function getPutApiV2PodcastsPodcastKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.podcasts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.podcasts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.podcasts>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.podcasts>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.podcasts>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2PodcastsPodcastKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.podcasts(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2PodcastsPodcastKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.podcasts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.podcasts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.podcasts>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v2.podcasts>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.podcasts>['put']>[1]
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
  const mutationDefaults = getPutApiV2PodcastsPodcastKeyMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2PodcastsPodcastKeyMutationKey() {
  return ['api', '/api/v2/podcasts/{podcastKey}', 'DELETE'] as const
}

export function getDeleteApiV2PodcastsPodcastKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.podcasts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.podcasts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.podcasts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.podcasts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.podcasts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2PodcastsPodcastKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.podcasts(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2PodcastsPodcastKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.podcasts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.podcasts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.podcasts>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v2.podcasts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.podcasts>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV2PodcastsPodcastKeyMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2PodcastsPodcastKeyEpisodesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.podcasts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.podcasts>['episodes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/podcasts/{podcastKey}/episodes', toValue(params), keyArgs] as const
}

export function getApiV2PodcastsPodcastKeyEpisodesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.podcasts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.podcasts>['episodes']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2PodcastsPodcastKeyEpisodesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .podcasts(toValue(params))
        .episodes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2PodcastsPodcastKeyEpisodes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.podcasts>['episodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.podcasts>['episodes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.podcasts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.podcasts>['episodes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.podcasts>['episodes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2PodcastsPodcastKeyEpisodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.podcasts>['episodes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2PodcastsPodcastKeyEpisodesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .podcasts(toValue(params))
          .episodes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV2PodcastsPodcastKeyEpisodesCreateMutationKey() {
  return ['api', '/api/v2/podcasts/{podcastKey}/episodes/create', 'POST'] as const
}

export function getPostApiV2PodcastsPodcastKeyEpisodesCreateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.podcasts>['episodes']['create']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.podcasts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.podcasts>['episodes']['create']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.podcasts>['episodes']['create']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v2.podcasts>['episodes']['create']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2PodcastsPodcastKeyEpisodesCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .podcasts(toValue(params))
        .episodes.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2PodcastsPodcastKeyEpisodesCreate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.podcasts>['episodes']['create']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.podcasts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v2.podcasts>['episodes']['create']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v2.podcasts>['episodes']['create']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.podcasts>['episodes']['create']['post']
            >[1]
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
  const mutationDefaults = getPostApiV2PodcastsPodcastKeyEpisodesCreateMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2PodcastsPodcastKeyEpisodesEpisodeKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.podcasts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v2.podcasts>['episodes']>[0]>,
) {
  return [
    'api',
    '/api/v2/podcasts/{podcastKey}/episodes/{episodeKey}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV2PodcastsPodcastKeyEpisodesEpisodeKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.podcasts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v2.podcasts>['episodes']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v2.podcasts>['episodes']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2PodcastsPodcastKeyEpisodesEpisodeKeyQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .podcasts(toValue(params))
        .episodes(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2PodcastsPodcastKeyEpisodesEpisodeKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.podcasts>['episodes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.podcasts>['episodes']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.podcasts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v2.podcasts>['episodes']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v2.podcasts>['episodes']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v2.podcasts>['episodes']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2PodcastsPodcastKeyEpisodesEpisodeKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v2.podcasts>['episodes']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV2PodcastsPodcastKeyEpisodesEpisodeKeyQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .podcasts(toValue(params))
          .episodes(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV2PodcastsPodcastKeyEpisodesEpisodeKeyMutationKey() {
  return ['api', '/api/v2/podcasts/{podcastKey}/episodes/{episodeKey}', 'PUT'] as const
}

export function getPutApiV2PodcastsPodcastKeyEpisodesEpisodeKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.podcasts>['episodes']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.podcasts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v2.podcasts>['episodes']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.podcasts>['episodes']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.v2.podcasts>['episodes']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.podcasts>['episodes']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2PodcastsPodcastKeyEpisodesEpisodeKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .podcasts(toValue(params))
        .episodes(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2PodcastsPodcastKeyEpisodesEpisodeKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.podcasts>['episodes']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.podcasts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v2.podcasts>['episodes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v2.podcasts>['episodes']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v2.podcasts>['episodes']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v2.podcasts>['episodes']>['put']
            >[1]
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
  const mutationDefaults = getPutApiV2PodcastsPodcastKeyEpisodesEpisodeKeyMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2PodcastsPodcastKeyEpisodesEpisodeKeyMutationKey() {
  return ['api', '/api/v2/podcasts/{podcastKey}/episodes/{episodeKey}', 'DELETE'] as const
}

export function getDeleteApiV2PodcastsPodcastKeyEpisodesEpisodeKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.podcasts>['episodes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.podcasts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v2.podcasts>['episodes']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v2.podcasts>['episodes']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.podcasts>['episodes']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.podcasts>['episodes']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2PodcastsPodcastKeyEpisodesEpisodeKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .podcasts(toValue(params))
        .episodes(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2PodcastsPodcastKeyEpisodesEpisodeKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.podcasts>['episodes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.podcasts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v2.podcasts>['episodes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.podcasts>['episodes']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v2.podcasts>['episodes']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v2.podcasts>['episodes']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiV2PodcastsPodcastKeyEpisodesEpisodeKeyMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2StationsCountriesQueryKey() {
  return ['api', '/api/v2/stations/countries'] as const
}

export function getApiV2StationsCountriesQueryOptions(
  options?: Parameters<typeof client.api.v2.stations.countries.get>[0],
) {
  return {
    queryKey: getApiV2StationsCountriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.stations.countries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2StationsCountries<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.stations.countries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.stations.countries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.stations.countries.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.stations.countries.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2StationsCountriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.stations.countries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2StationsCountriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.stations.countries.get({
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

export function getApiV2StationsGenresQueryKey() {
  return ['api', '/api/v2/stations/genres'] as const
}

export function getApiV2StationsGenresQueryOptions(
  options?: Parameters<typeof client.api.v2.stations.genres.get>[0],
) {
  return {
    queryKey: getApiV2StationsGenresQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.stations.genres.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2StationsGenres<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.stations.genres.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.stations.genres.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.stations.genres.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.stations.genres.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2StationsGenresQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.stations.genres.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2StationsGenresQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.stations.genres.get({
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

export function getApiV2StationsLanguagesQueryKey() {
  return ['api', '/api/v2/stations/languages'] as const
}

export function getApiV2StationsLanguagesQueryOptions(
  options?: Parameters<typeof client.api.v2.stations.languages.get>[0],
) {
  return {
    queryKey: getApiV2StationsLanguagesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.stations.languages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2StationsLanguages<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.stations.languages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.stations.languages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.stations.languages.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.stations.languages.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2StationsLanguagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.stations.languages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2StationsLanguagesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.stations.languages.get({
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

export function getApiV2StationsListQueryKey(
  options?: Parameters<typeof client.api.v2.stations.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/stations/list', keyArgs] as const
}

export function getApiV2StationsListQueryOptions(
  options?: Parameters<typeof client.api.v2.stations.list.get>[0],
) {
  return {
    queryKey: getApiV2StationsListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.stations.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2StationsList<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.stations.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.stations.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.stations.list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.stations.list.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2StationsListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.stations.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2StationsListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.stations.list.get({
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

export function getPostApiV2StationsSearchMutationKey() {
  return ['api', '/api/v2/stations/search', 'POST'] as const
}

export function getPostApiV2StationsSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.stations.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.stations.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.stations.search.post>[0]
      options?: Parameters<typeof client.api.v2.stations.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2StationsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.stations.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2StationsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.stations.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.stations.search.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.stations.search.post>[0]
            options?: Parameters<typeof client.api.v2.stations.search.post>[1]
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
  const mutationDefaults = getPostApiV2StationsSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
