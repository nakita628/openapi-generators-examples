import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiV2PodcastsCategoriesQueryKey() {
  return ['api', '/api/v2/podcasts/categories'] as const
}

export function getApiV2PodcastsCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.podcasts.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.podcasts.categories.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v2.podcasts.categories.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.podcasts.categories.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PodcastsCategoriesQueryKey>
  >({
    queryKey: getApiV2PodcastsCategoriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.podcasts.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV2PodcastsCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.podcasts.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.podcasts.categories.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.podcasts.categories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV2PodcastsCategoriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.podcasts.categories.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV2PodcastsCategoriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV2PodcastsCountriesQueryKey() {
  return ['api', '/api/v2/podcasts/countries'] as const
}

export function getApiV2PodcastsCountriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.podcasts.countries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.podcasts.countries.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.podcasts.countries.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.podcasts.countries.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PodcastsCountriesQueryKey>
  >({
    queryKey: getApiV2PodcastsCountriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.podcasts.countries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV2PodcastsCountries<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.podcasts.countries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.podcasts.countries.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.podcasts.countries.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV2PodcastsCountriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.podcasts.countries.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV2PodcastsCountriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiV2PodcastsCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.podcasts.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV2PodcastsCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV2PodcastsLanguagesQueryKey() {
  return ['api', '/api/v2/podcasts/languages'] as const
}

export function getApiV2PodcastsLanguagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.podcasts.languages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.podcasts.languages.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.podcasts.languages.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.podcasts.languages.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PodcastsLanguagesQueryKey>
  >({
    queryKey: getApiV2PodcastsLanguagesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.podcasts.languages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV2PodcastsLanguages<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.podcasts.languages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.podcasts.languages.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.podcasts.languages.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV2PodcastsLanguagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.podcasts.languages.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV2PodcastsLanguagesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiV2PodcastsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.podcasts.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV2PodcastsSearchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV2PodcastsPodcastKeyQueryKey(
  params: Parameters<typeof client.api.v2.podcasts>[0],
) {
  return ['api', '/api/v2/podcasts/{podcastKey}', params] as const
}

export function getApiV2PodcastsPodcastKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.podcasts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.podcasts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.podcasts>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.podcasts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.podcasts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PodcastsPodcastKeyQueryKey>
  >({
    queryKey: getApiV2PodcastsPodcastKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .podcasts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV2PodcastsPodcastKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.podcasts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.podcasts>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v2.podcasts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.podcasts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV2PodcastsPodcastKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.podcasts>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV2PodcastsPodcastKeyQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.v2.podcasts>[0]) {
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
      const { data, error } = await client.api.v2.podcasts(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV2PodcastsPodcastKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.podcasts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v2.podcasts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiV2PodcastsPodcastKeyMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.v2.podcasts>[0]) {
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
      const { data, error } = await client.api.v2.podcasts(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV2PodcastsPodcastKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.podcasts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v2.podcasts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV2PodcastsPodcastKeyMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV2PodcastsPodcastKeyEpisodesQueryKey(
  params: Parameters<typeof client.api.v2.podcasts>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.podcasts>['episodes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/podcasts/{podcastKey}/episodes', params, keyArgs] as const
}

export function getApiV2PodcastsPodcastKeyEpisodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.podcasts>['episodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.podcasts>['episodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.podcasts>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.podcasts>['episodes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.podcasts>['episodes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PodcastsPodcastKeyEpisodesQueryKey>
  >({
    queryKey: getApiV2PodcastsPodcastKeyEpisodesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .podcasts(params)
        .episodes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV2PodcastsPodcastKeyEpisodes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.podcasts>['episodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.podcasts>['episodes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v2.podcasts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.podcasts>['episodes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV2PodcastsPodcastKeyEpisodesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.podcasts>['episodes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV2PodcastsPodcastKeyEpisodesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.v2.podcasts>[0]) {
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
        .podcasts(params)
        .episodes.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV2PodcastsPodcastKeyEpisodesCreate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.podcasts>['episodes']['create']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v2.podcasts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV2PodcastsPodcastKeyEpisodesCreateMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV2PodcastsPodcastKeyEpisodesEpisodeKeyQueryKey(
  params: Parameters<typeof client.api.v2.podcasts>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.podcasts>['episodes']>[0],
) {
  return ['api', '/api/v2/podcasts/{podcastKey}/episodes/{episodeKey}', params, params2] as const
}

export function getApiV2PodcastsPodcastKeyEpisodesEpisodeKeyQueryOptions<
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
  params: Parameters<typeof client.api.v2.podcasts>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.podcasts>['episodes']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v2.podcasts>['episodes']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.podcasts>['episodes']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PodcastsPodcastKeyEpisodesEpisodeKeyQueryKey>
  >({
    queryKey: getApiV2PodcastsPodcastKeyEpisodesEpisodeKeyQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .podcasts(params)
        .episodes(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV2PodcastsPodcastKeyEpisodesEpisodeKey<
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
  params: () => Parameters<typeof client.api.v2.podcasts>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v2.podcasts>['episodes']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v2.podcasts>['episodes']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV2PodcastsPodcastKeyEpisodesEpisodeKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v2.podcasts>['episodes']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV2PodcastsPodcastKeyEpisodesEpisodeKeyQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.api.v2.podcasts>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.podcasts>['episodes']>[0],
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
        .podcasts(params)
        .episodes(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV2PodcastsPodcastKeyEpisodesEpisodeKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.podcasts>['episodes']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v2.podcasts>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v2.podcasts>['episodes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiV2PodcastsPodcastKeyEpisodesEpisodeKeyMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.api.v2.podcasts>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.podcasts>['episodes']>[0],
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
        .podcasts(params)
        .episodes(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV2PodcastsPodcastKeyEpisodesEpisodeKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.podcasts>['episodes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v2.podcasts>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v2.podcasts>['episodes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV2PodcastsPodcastKeyEpisodesEpisodeKeyMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV2StationsCountriesQueryKey() {
  return ['api', '/api/v2/stations/countries'] as const
}

export function getApiV2StationsCountriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.stations.countries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.stations.countries.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.stations.countries.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.stations.countries.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2StationsCountriesQueryKey>
  >({
    queryKey: getApiV2StationsCountriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.stations.countries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV2StationsCountries<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.stations.countries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.stations.countries.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.stations.countries.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV2StationsCountriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.stations.countries.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV2StationsCountriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV2StationsGenresQueryKey() {
  return ['api', '/api/v2/stations/genres'] as const
}

export function getApiV2StationsGenresQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.stations.genres.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.stations.genres.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.stations.genres.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.stations.genres.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2StationsGenresQueryKey>
  >({
    queryKey: getApiV2StationsGenresQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.stations.genres.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV2StationsGenres<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.stations.genres.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.stations.genres.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.stations.genres.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV2StationsGenresQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.stations.genres.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV2StationsGenresQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV2StationsLanguagesQueryKey() {
  return ['api', '/api/v2/stations/languages'] as const
}

export function getApiV2StationsLanguagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.stations.languages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.stations.languages.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.stations.languages.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.stations.languages.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2StationsLanguagesQueryKey>
  >({
    queryKey: getApiV2StationsLanguagesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.stations.languages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV2StationsLanguages<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.stations.languages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.stations.languages.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.stations.languages.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV2StationsLanguagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.stations.languages.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV2StationsLanguagesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV2StationsListQueryKey(
  options?: Parameters<typeof client.api.v2.stations.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/stations/list', keyArgs] as const
}

export function getApiV2StationsListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.stations.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.stations.list.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.stations.list.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.stations.list.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2StationsListQueryKey>
  >({
    queryKey: getApiV2StationsListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.stations.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV2StationsList<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.stations.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.stations.list.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.stations.list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV2StationsListQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.stations.list.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV2StationsListQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiV2StationsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.stations.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV2StationsSearchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
