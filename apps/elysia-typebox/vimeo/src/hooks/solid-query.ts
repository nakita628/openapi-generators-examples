import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getCategoriesKey() {
  return ['categories'] as const
}

export function getChannelsKey() {
  return ['channels'] as const
}

export function getContentratingsKey() {
  return ['contentratings'] as const
}

export function getCreativecommonsKey() {
  return ['creativecommons'] as const
}

export function getGroupsKey() {
  return ['groups'] as const
}

export function getLanguagesKey() {
  return ['languages'] as const
}

export function getMeKey() {
  return ['me'] as const
}

export function getOauthKey() {
  return ['oauth'] as const
}

export function getOndemandKey() {
  return ['ondemand'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getTokensKey() {
  return ['tokens'] as const
}

export function getTutorialKey() {
  return ['tutorial'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getVideosKey() {
  return ['videos'] as const
}

export function getIndexQueryKey(options?: Parameters<typeof client.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['', '/', keyArgs] as const
}

export function getIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(options?: Parameters<typeof client.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndexQueryKey>
  >({
    queryKey: getIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getCategoriesQueryKey(options?: Parameters<typeof client.categories.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['categories', '/categories', keyArgs] as const
}

export function getCategoriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.get>>['error'], null>,
>(options?: Parameters<typeof client.categories.get>[0]) {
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
        fetch: { ...options?.fetch, signal },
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
  options?: () => {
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
    options?: Parameters<typeof client.categories.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCategoriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getCategoriesCategoryQueryKey(params: Parameters<typeof client.categories>[0]) {
  return ['categories', '/categories/{category}', params] as const
}

export function getCategoriesCategoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.categories>[0],
  options?: Parameters<ReturnType<typeof client.categories>['get']>[0],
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
    queryKey: getCategoriesCategoryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .categories(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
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
  options?: () => {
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
    options?: Parameters<ReturnType<typeof client.categories>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCategoriesCategoryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCategoriesCategoryChannelsQueryKey(
  params: Parameters<typeof client.categories>[0],
  options?: Parameters<ReturnType<typeof client.categories>['channels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['categories', '/categories/{category}/channels', params, keyArgs] as const
}

export function getCategoriesCategoryChannelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['channels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.categories>['channels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.categories>[0],
  options?: Parameters<ReturnType<typeof client.categories>['channels']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.categories>['channels']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCategoriesCategoryChannelsQueryKey>
  >({
    queryKey: getCategoriesCategoryChannelsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .categories(params)
        .channels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCategoriesCategoryChannels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['channels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.categories>['channels']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.categories>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.categories>['channels']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCategoriesCategoryChannelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.categories>['channels']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCategoriesCategoryChannelsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCategoriesCategoryGroupsQueryKey(
  params: Parameters<typeof client.categories>[0],
  options?: Parameters<ReturnType<typeof client.categories>['groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['categories', '/categories/{category}/groups', params, keyArgs] as const
}

export function getCategoriesCategoryGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.categories>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.categories>[0],
  options?: Parameters<ReturnType<typeof client.categories>['groups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.categories>['groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCategoriesCategoryGroupsQueryKey>
  >({
    queryKey: getCategoriesCategoryGroupsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .categories(params)
        .groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCategoriesCategoryGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.categories>['groups']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.categories>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.categories>['groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCategoriesCategoryGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.categories>['groups']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCategoriesCategoryGroupsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCategoriesCategoryVideosQueryKey(
  params: Parameters<typeof client.categories>[0],
  options?: Parameters<ReturnType<typeof client.categories>['videos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['categories', '/categories/{category}/videos', params, keyArgs] as const
}

export function getCategoriesCategoryVideosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.categories>['videos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.categories>[0],
  options?: Parameters<ReturnType<typeof client.categories>['videos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.categories>['videos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCategoriesCategoryVideosQueryKey>
  >({
    queryKey: getCategoriesCategoryVideosQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .categories(params)
        .videos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCategoriesCategoryVideos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.categories>['videos']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.categories>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.categories>['videos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCategoriesCategoryVideosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.categories>['videos']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCategoriesCategoryVideosQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCategoriesCategoryVideosVideoIdQueryKey(
  params: Parameters<typeof client.categories>[0],
  params2: Parameters<ReturnType<typeof client.categories>['videos']>[0],
) {
  return ['categories', '/categories/{category}/videos/{video_id}', params, params2] as const
}

export function getCategoriesCategoryVideosVideoIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.categories>['videos']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.categories>['videos']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.categories>[0],
  params2: Parameters<ReturnType<typeof client.categories>['videos']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.categories>['videos']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.categories>['videos']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCategoriesCategoryVideosVideoIdQueryKey>
  >({
    queryKey: getCategoriesCategoryVideosVideoIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .categories(params)
        .videos(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCategoriesCategoryVideosVideoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.categories>['videos']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.categories>['videos']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.categories>[0],
  params2: () => Parameters<ReturnType<typeof client.categories>['videos']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.categories>['videos']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCategoriesCategoryVideosVideoIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.categories>['videos']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCategoriesCategoryVideosVideoIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getChannelsQueryKey(options?: Parameters<typeof client.channels.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels', keyArgs] as const
}

export function getChannelsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channels.get>>['error'], null>,
>(options?: Parameters<typeof client.channels.get>[0]) {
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
        fetch: { ...options?.fetch, signal },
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
  options?: () => {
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
    options?: Parameters<typeof client.channels.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getChannelsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostChannelsMutationKey() {
  return ['channels', '/channels', 'POST'] as const
}

export function getPostChannelsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.channels.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.channels.post>[0]
      options?: Parameters<typeof client.channels.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostChannels<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.channels.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.channels.post>[0]
            options?: Parameters<typeof client.channels.post>[1]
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
    const mutationDefaults = getPostChannelsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getChannelsChannelIdQueryKey(params: Parameters<typeof client.channels>[0]) {
  return ['channels', '/channels/{channel_id}', params] as const
}

export function getChannelsChannelIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.channels>[0],
  options?: Parameters<ReturnType<typeof client.channels>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsChannelIdQueryKey>
  >({
    queryKey: getChannelsChannelIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .channels(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createChannelsChannelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.channels>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChannelsChannelIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.channels>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getChannelsChannelIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteChannelsChannelIdMutationKey() {
  return ['channels', '/channels/{channel_id}', 'DELETE'] as const
}

export function getDeleteChannelsChannelIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.channels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.channels>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.channels>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChannelsChannelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteChannelsChannelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.channels>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.channels>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.channels>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.channels>['delete']>[1]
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
    const mutationDefaults = getDeleteChannelsChannelIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchChannelsChannelIdMutationKey() {
  return ['channels', '/channels/{channel_id}', 'PATCH'] as const
}

export function getPatchChannelsChannelIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channels>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.channels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.channels>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.channels>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchChannelsChannelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchChannelsChannelId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channels>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.channels>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.channels>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.channels>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.channels>['patch']>[1]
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
    const mutationDefaults = getPatchChannelsChannelIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getChannelsChannelIdCategoriesQueryKey(
  params: Parameters<typeof client.channels>[0],
) {
  return ['channels', '/channels/{channel_id}/categories', params] as const
}

export function getChannelsChannelIdCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['categories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: Parameters<ReturnType<typeof client.channels>['categories']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['categories']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsChannelIdCategoriesQueryKey>
  >({
    queryKey: getChannelsChannelIdCategoriesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .channels(params)
        .categories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createChannelsChannelIdCategories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['categories']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.channels>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.channels>['categories']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChannelsChannelIdCategoriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.channels>['categories']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getChannelsChannelIdCategoriesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutChannelsChannelIdCategoriesMutationKey() {
  return ['channels', '/channels/{channel_id}/categories', 'PUT'] as const
}

export function getPutChannelsChannelIdCategoriesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['categories']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.channels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['categories']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.channels>['categories']['put']>[0]
      options?: Parameters<ReturnType<typeof client.channels>['categories']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChannelsChannelIdCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).categories.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutChannelsChannelIdCategories<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['categories']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.channels>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.channels>['categories']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.channels>['categories']['put']>[0]
            options?: Parameters<ReturnType<typeof client.channels>['categories']['put']>[1]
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
    const mutationDefaults = getPutChannelsChannelIdCategoriesMutationOptions<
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

export function getPutChannelsChannelIdCategoriesCategoryMutationKey() {
  return ['channels', '/channels/{channel_id}/categories/{category}', 'PUT'] as const
}

export function getPutChannelsChannelIdCategoriesCategoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['categories']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['categories']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['categories']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.channels>['categories']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.channels>['categories']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChannelsChannelIdCategoriesCategoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).categories(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutChannelsChannelIdCategoriesCategory<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['categories']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.channels>[0],
  params2: () => Parameters<ReturnType<typeof client.channels>['categories']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.channels>['categories']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.channels>['categories']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.channels>['categories']>['put']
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
    const mutationDefaults = getPutChannelsChannelIdCategoriesCategoryMutationOptions<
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

export function getDeleteChannelsChannelIdCategoriesCategoryMutationKey() {
  return ['channels', '/channels/{channel_id}/categories/{category}', 'DELETE'] as const
}

export function getDeleteChannelsChannelIdCategoriesCategoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['categories']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['categories']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['categories']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.channels>['categories']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.channels>['categories']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChannelsChannelIdCategoriesCategoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .channels(params)
        .categories(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteChannelsChannelIdCategoriesCategory<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['categories']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.channels>[0],
  params2: () => Parameters<ReturnType<typeof client.channels>['categories']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.channels>['categories']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.channels>['categories']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.channels>['categories']>['delete']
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
    const mutationDefaults = getDeleteChannelsChannelIdCategoriesCategoryMutationOptions<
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

export function getChannelsChannelIdModeratorsQueryKey(
  params: Parameters<typeof client.channels>[0],
  options?: Parameters<ReturnType<typeof client.channels>['moderators']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels/{channel_id}/moderators', params, keyArgs] as const
}

export function getChannelsChannelIdModeratorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['moderators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['moderators']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: Parameters<ReturnType<typeof client.channels>['moderators']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['moderators']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsChannelIdModeratorsQueryKey>
  >({
    queryKey: getChannelsChannelIdModeratorsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .channels(params)
        .moderators.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createChannelsChannelIdModerators<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['moderators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['moderators']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.channels>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.channels>['moderators']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChannelsChannelIdModeratorsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.channels>['moderators']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getChannelsChannelIdModeratorsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutChannelsChannelIdModeratorsMutationKey() {
  return ['channels', '/channels/{channel_id}/moderators', 'PUT'] as const
}

export function getPutChannelsChannelIdModeratorsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['moderators']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.channels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['moderators']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.channels>['moderators']['put']>[0]
      options?: Parameters<ReturnType<typeof client.channels>['moderators']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChannelsChannelIdModeratorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).moderators.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutChannelsChannelIdModerators<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['moderators']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.channels>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.channels>['moderators']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.channels>['moderators']['put']>[0]
            options?: Parameters<ReturnType<typeof client.channels>['moderators']['put']>[1]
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
    const mutationDefaults = getPutChannelsChannelIdModeratorsMutationOptions<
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

export function getDeleteChannelsChannelIdModeratorsMutationKey() {
  return ['channels', '/channels/{channel_id}/moderators', 'DELETE'] as const
}

export function getDeleteChannelsChannelIdModeratorsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['moderators']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.channels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['moderators']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.channels>['moderators']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.channels>['moderators']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChannelsChannelIdModeratorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).moderators.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteChannelsChannelIdModerators<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['moderators']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.channels>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.channels>['moderators']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.channels>['moderators']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.channels>['moderators']['delete']>[1]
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
    const mutationDefaults = getDeleteChannelsChannelIdModeratorsMutationOptions<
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

export function getPatchChannelsChannelIdModeratorsMutationKey() {
  return ['channels', '/channels/{channel_id}/moderators', 'PATCH'] as const
}

export function getPatchChannelsChannelIdModeratorsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['moderators']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.channels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['moderators']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.channels>['moderators']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.channels>['moderators']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchChannelsChannelIdModeratorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).moderators.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchChannelsChannelIdModerators<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['moderators']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.channels>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.channels>['moderators']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.channels>['moderators']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.channels>['moderators']['patch']>[1]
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
    const mutationDefaults = getPatchChannelsChannelIdModeratorsMutationOptions<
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

export function getChannelsChannelIdModeratorsUserIdQueryKey(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['moderators']>[0],
) {
  return ['channels', '/channels/{channel_id}/moderators/{user_id}', params, params2] as const
}

export function getChannelsChannelIdModeratorsUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['moderators']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['moderators']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['moderators']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.channels>['moderators']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['moderators']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsChannelIdModeratorsUserIdQueryKey>
  >({
    queryKey: getChannelsChannelIdModeratorsUserIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .channels(params)
        .moderators(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createChannelsChannelIdModeratorsUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['moderators']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['moderators']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.channels>[0],
  params2: () => Parameters<ReturnType<typeof client.channels>['moderators']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.channels>['moderators']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChannelsChannelIdModeratorsUserIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.channels>['moderators']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getChannelsChannelIdModeratorsUserIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutChannelsChannelIdModeratorsUserIdMutationKey() {
  return ['channels', '/channels/{channel_id}/moderators/{user_id}', 'PUT'] as const
}

export function getPutChannelsChannelIdModeratorsUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['moderators']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['moderators']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['moderators']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.channels>['moderators']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.channels>['moderators']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChannelsChannelIdModeratorsUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).moderators(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutChannelsChannelIdModeratorsUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['moderators']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.channels>[0],
  params2: () => Parameters<ReturnType<typeof client.channels>['moderators']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.channels>['moderators']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.channels>['moderators']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.channels>['moderators']>['put']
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
    const mutationDefaults = getPutChannelsChannelIdModeratorsUserIdMutationOptions<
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

export function getDeleteChannelsChannelIdModeratorsUserIdMutationKey() {
  return ['channels', '/channels/{channel_id}/moderators/{user_id}', 'DELETE'] as const
}

export function getDeleteChannelsChannelIdModeratorsUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['moderators']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['moderators']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['moderators']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.channels>['moderators']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.channels>['moderators']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChannelsChannelIdModeratorsUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .channels(params)
        .moderators(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteChannelsChannelIdModeratorsUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['moderators']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.channels>[0],
  params2: () => Parameters<ReturnType<typeof client.channels>['moderators']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.channels>['moderators']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.channels>['moderators']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.channels>['moderators']>['delete']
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
    const mutationDefaults = getDeleteChannelsChannelIdModeratorsUserIdMutationOptions<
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

export function getChannelsChannelIdPrivacyUsersQueryKey(
  params: Parameters<typeof client.channels>[0],
  options?: Parameters<ReturnType<typeof client.channels>['privacy']['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels/{channel_id}/privacy/users', params, keyArgs] as const
}

export function getChannelsChannelIdPrivacyUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['privacy']['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['privacy']['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: Parameters<ReturnType<typeof client.channels>['privacy']['users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['privacy']['users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsChannelIdPrivacyUsersQueryKey>
  >({
    queryKey: getChannelsChannelIdPrivacyUsersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .channels(params)
        .privacy.users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createChannelsChannelIdPrivacyUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['privacy']['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['privacy']['users']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.channels>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.channels>['privacy']['users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChannelsChannelIdPrivacyUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.channels>['privacy']['users']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getChannelsChannelIdPrivacyUsersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutChannelsChannelIdPrivacyUsersMutationKey() {
  return ['channels', '/channels/{channel_id}/privacy/users', 'PUT'] as const
}

export function getPutChannelsChannelIdPrivacyUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['privacy']['users']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.channels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['privacy']['users']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.channels>['privacy']['users']['put']>[0]
      options?: Parameters<ReturnType<typeof client.channels>['privacy']['users']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChannelsChannelIdPrivacyUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).privacy.users.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutChannelsChannelIdPrivacyUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['privacy']['users']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.channels>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.channels>['privacy']['users']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.channels>['privacy']['users']['put']>[0]
            options?: Parameters<ReturnType<typeof client.channels>['privacy']['users']['put']>[1]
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
    const mutationDefaults = getPutChannelsChannelIdPrivacyUsersMutationOptions<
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

export function getPutChannelsChannelIdPrivacyUsersUserIdMutationKey() {
  return ['channels', '/channels/{channel_id}/privacy/users/{user_id}', 'PUT'] as const
}

export function getPutChannelsChannelIdPrivacyUsersUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['privacy']['users']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['privacy']['users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.channels>['privacy']['users']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.channels>['privacy']['users']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.channels>['privacy']['users']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChannelsChannelIdPrivacyUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .channels(params)
        .privacy.users(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutChannelsChannelIdPrivacyUsersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['privacy']['users']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.channels>[0],
  params2: () => Parameters<ReturnType<typeof client.channels>['privacy']['users']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.channels>['privacy']['users']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.channels>['privacy']['users']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.channels>['privacy']['users']>['put']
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
    const mutationDefaults = getPutChannelsChannelIdPrivacyUsersUserIdMutationOptions<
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

export function getDeleteChannelsChannelIdPrivacyUsersUserIdMutationKey() {
  return ['channels', '/channels/{channel_id}/privacy/users/{user_id}', 'DELETE'] as const
}

export function getDeleteChannelsChannelIdPrivacyUsersUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['privacy']['users']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['privacy']['users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.channels>['privacy']['users']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.channels>['privacy']['users']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.channels>['privacy']['users']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChannelsChannelIdPrivacyUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .channels(params)
        .privacy.users(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteChannelsChannelIdPrivacyUsersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['privacy']['users']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.channels>[0],
  params2: () => Parameters<ReturnType<typeof client.channels>['privacy']['users']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.channels>['privacy']['users']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.channels>['privacy']['users']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.channels>['privacy']['users']>['delete']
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
    const mutationDefaults = getDeleteChannelsChannelIdPrivacyUsersUserIdMutationOptions<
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

export function getChannelsChannelIdTagsQueryKey(params: Parameters<typeof client.channels>[0]) {
  return ['channels', '/channels/{channel_id}/tags', params] as const
}

export function getChannelsChannelIdTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: Parameters<ReturnType<typeof client.channels>['tags']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsChannelIdTagsQueryKey>
  >({
    queryKey: getChannelsChannelIdTagsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .channels(params)
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createChannelsChannelIdTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['tags']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.channels>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.channels>['tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChannelsChannelIdTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.channels>['tags']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getChannelsChannelIdTagsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutChannelsChannelIdTagsMutationKey() {
  return ['channels', '/channels/{channel_id}/tags', 'PUT'] as const
}

export function getPutChannelsChannelIdTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['tags']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.channels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['tags']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.channels>['tags']['put']>[0]
      options?: Parameters<ReturnType<typeof client.channels>['tags']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChannelsChannelIdTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).tags.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutChannelsChannelIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['tags']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.channels>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.channels>['tags']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.channels>['tags']['put']>[0]
            options?: Parameters<ReturnType<typeof client.channels>['tags']['put']>[1]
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
    const mutationDefaults = getPutChannelsChannelIdTagsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getChannelsChannelIdTagsWordQueryKey(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['tags']>[0],
) {
  return ['channels', '/channels/{channel_id}/tags/{word}', params, params2] as const
}

export function getChannelsChannelIdTagsWordQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['tags']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['tags']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.channels>['tags']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['tags']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsChannelIdTagsWordQueryKey>
  >({
    queryKey: getChannelsChannelIdTagsWordQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .channels(params)
        .tags(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createChannelsChannelIdTagsWord<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['tags']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['tags']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.channels>[0],
  params2: () => Parameters<ReturnType<typeof client.channels>['tags']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['tags']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChannelsChannelIdTagsWordQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.channels>['tags']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getChannelsChannelIdTagsWordQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutChannelsChannelIdTagsWordMutationKey() {
  return ['channels', '/channels/{channel_id}/tags/{word}', 'PUT'] as const
}

export function getPutChannelsChannelIdTagsWordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['tags']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['tags']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['tags']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.channels>['tags']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.channels>['tags']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChannelsChannelIdTagsWordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).tags(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutChannelsChannelIdTagsWord<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['tags']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.channels>[0],
  params2: () => Parameters<ReturnType<typeof client.channels>['tags']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['tags']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.channels>['tags']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.channels>['tags']>['put']>[1]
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
    const mutationDefaults = getPutChannelsChannelIdTagsWordMutationOptions<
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

export function getDeleteChannelsChannelIdTagsWordMutationKey() {
  return ['channels', '/channels/{channel_id}/tags/{word}', 'DELETE'] as const
}

export function getDeleteChannelsChannelIdTagsWordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['tags']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['tags']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['tags']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.channels>['tags']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.channels>['tags']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChannelsChannelIdTagsWordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).tags(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteChannelsChannelIdTagsWord<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['tags']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.channels>[0],
  params2: () => Parameters<ReturnType<typeof client.channels>['tags']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['tags']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.channels>['tags']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.channels>['tags']>['delete']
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
    const mutationDefaults = getDeleteChannelsChannelIdTagsWordMutationOptions<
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

export function getChannelsChannelIdUsersQueryKey(
  params: Parameters<typeof client.channels>[0],
  options: Parameters<ReturnType<typeof client.channels>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels/{channel_id}/users', params, keyArgs] as const
}

export function getChannelsChannelIdUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options: Parameters<ReturnType<typeof client.channels>['users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsChannelIdUsersQueryKey>
  >({
    queryKey: getChannelsChannelIdUsersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .channels(params)
        .users.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createChannelsChannelIdUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['users']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.channels>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.channels>['users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChannelsChannelIdUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.channels>['users']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getChannelsChannelIdUsersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getChannelsChannelIdVideosQueryKey(
  params: Parameters<typeof client.channels>[0],
  options?: Parameters<ReturnType<typeof client.channels>['videos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels/{channel_id}/videos', params, keyArgs] as const
}

export function getChannelsChannelIdVideosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['videos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: Parameters<ReturnType<typeof client.channels>['videos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['videos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsChannelIdVideosQueryKey>
  >({
    queryKey: getChannelsChannelIdVideosQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .channels(params)
        .videos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createChannelsChannelIdVideos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['videos']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.channels>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.channels>['videos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChannelsChannelIdVideosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.channels>['videos']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getChannelsChannelIdVideosQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutChannelsChannelIdVideosMutationKey() {
  return ['channels', '/channels/{channel_id}/videos', 'PUT'] as const
}

export function getPutChannelsChannelIdVideosMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['videos']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.channels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['videos']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.channels>['videos']['put']>[0]
      options?: Parameters<ReturnType<typeof client.channels>['videos']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChannelsChannelIdVideosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).videos.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutChannelsChannelIdVideos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['videos']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.channels>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.channels>['videos']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.channels>['videos']['put']>[0]
            options?: Parameters<ReturnType<typeof client.channels>['videos']['put']>[1]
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
    const mutationDefaults = getPutChannelsChannelIdVideosMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteChannelsChannelIdVideosMutationKey() {
  return ['channels', '/channels/{channel_id}/videos', 'DELETE'] as const
}

export function getDeleteChannelsChannelIdVideosMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['videos']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.channels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['videos']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.channels>['videos']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.channels>['videos']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChannelsChannelIdVideosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).videos.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteChannelsChannelIdVideos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['videos']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.channels>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.channels>['videos']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.channels>['videos']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.channels>['videos']['delete']>[1]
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
    const mutationDefaults = getDeleteChannelsChannelIdVideosMutationOptions<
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

export function getChannelsChannelIdVideosVideoIdQueryKey(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['videos']>[0],
) {
  return ['channels', '/channels/{channel_id}/videos/{video_id}', params, params2] as const
}

export function getChannelsChannelIdVideosVideoIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['videos']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.channels>['videos']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsChannelIdVideosVideoIdQueryKey>
  >({
    queryKey: getChannelsChannelIdVideosVideoIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .channels(params)
        .videos(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createChannelsChannelIdVideosVideoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.channels>[0],
  params2: () => Parameters<ReturnType<typeof client.channels>['videos']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChannelsChannelIdVideosVideoIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.channels>['videos']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getChannelsChannelIdVideosVideoIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutChannelsChannelIdVideosVideoIdMutationKey() {
  return ['channels', '/channels/{channel_id}/videos/{video_id}', 'PUT'] as const
}

export function getPutChannelsChannelIdVideosVideoIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['videos']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.channels>['videos']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.channels>['videos']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChannelsChannelIdVideosVideoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).videos(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutChannelsChannelIdVideosVideoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.channels>[0],
  params2: () => Parameters<ReturnType<typeof client.channels>['videos']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.channels>['videos']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.channels>['videos']>['put']>[1]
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
    const mutationDefaults = getPutChannelsChannelIdVideosVideoIdMutationOptions<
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

export function getDeleteChannelsChannelIdVideosVideoIdMutationKey() {
  return ['channels', '/channels/{channel_id}/videos/{video_id}', 'DELETE'] as const
}

export function getDeleteChannelsChannelIdVideosVideoIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['videos']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.channels>['videos']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.channels>['videos']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChannelsChannelIdVideosVideoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).videos(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteChannelsChannelIdVideosVideoId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.channels>[0],
  params2: () => Parameters<ReturnType<typeof client.channels>['videos']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.channels>['videos']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.channels>['videos']>['delete']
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
    const mutationDefaults = getDeleteChannelsChannelIdVideosVideoIdMutationOptions<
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

export function getChannelsChannelIdVideosVideoIdCommentsQueryKey(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['videos']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.channels>['videos']>['comments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'channels',
    '/channels/{channel_id}/videos/{video_id}/comments',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getChannelsChannelIdVideosVideoIdCommentsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['comments']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['comments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['videos']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.channels>['videos']>['comments']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['comments']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsChannelIdVideosVideoIdCommentsQueryKey>
  >({
    queryKey: getChannelsChannelIdVideosVideoIdCommentsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .channels(params)
        .videos(params2)
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createChannelsChannelIdVideosVideoIdComments<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['comments']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['comments']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.channels>[0],
  params2: () => Parameters<ReturnType<typeof client.channels>['videos']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.channels>['videos']>['comments']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChannelsChannelIdVideosVideoIdCommentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.channels>['videos']>['comments']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getChannelsChannelIdVideosVideoIdCommentsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostChannelsChannelIdVideosVideoIdCommentsMutationKey() {
  return ['channels', '/channels/{channel_id}/videos/{video_id}/comments', 'POST'] as const
}

export function getPostChannelsChannelIdVideosVideoIdCommentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['comments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['videos']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['comments']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.channels>['videos']>['comments']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.channels>['videos']>['comments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsChannelIdVideosVideoIdCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .channels(params)
        .videos(params2)
        .comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostChannelsChannelIdVideosVideoIdComments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['comments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.channels>[0],
  params2: () => Parameters<ReturnType<typeof client.channels>['videos']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.channels>['videos']>['comments']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.channels>['videos']>['comments']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.channels>['videos']>['comments']['post']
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
    const mutationDefaults = getPostChannelsChannelIdVideosVideoIdCommentsMutationOptions<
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

export function getChannelsChannelIdVideosVideoIdCreditsQueryKey(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['videos']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.channels>['videos']>['credits']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'channels',
    '/channels/{channel_id}/videos/{video_id}/credits',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getChannelsChannelIdVideosVideoIdCreditsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['credits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['credits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['videos']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.channels>['videos']>['credits']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['credits']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsChannelIdVideosVideoIdCreditsQueryKey>
  >({
    queryKey: getChannelsChannelIdVideosVideoIdCreditsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .channels(params)
        .videos(params2)
        .credits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createChannelsChannelIdVideosVideoIdCredits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['credits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['credits']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.channels>[0],
  params2: () => Parameters<ReturnType<typeof client.channels>['videos']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['credits']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChannelsChannelIdVideosVideoIdCreditsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.channels>['videos']>['credits']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getChannelsChannelIdVideosVideoIdCreditsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostChannelsChannelIdVideosVideoIdCreditsMutationKey() {
  return ['channels', '/channels/{channel_id}/videos/{video_id}/credits', 'POST'] as const
}

export function getPostChannelsChannelIdVideosVideoIdCreditsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['credits']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['videos']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['credits']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.channels>['videos']>['credits']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.channels>['videos']>['credits']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsChannelIdVideosVideoIdCreditsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .channels(params)
        .videos(params2)
        .credits.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostChannelsChannelIdVideosVideoIdCredits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['credits']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.channels>[0],
  params2: () => Parameters<ReturnType<typeof client.channels>['videos']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.channels>['videos']>['credits']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.channels>['videos']>['credits']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.channels>['videos']>['credits']['post']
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
    const mutationDefaults = getPostChannelsChannelIdVideosVideoIdCreditsMutationOptions<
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

export function getChannelsChannelIdVideosVideoIdLikesQueryKey(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['videos']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.channels>['videos']>['likes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'channels',
    '/channels/{channel_id}/videos/{video_id}/likes',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getChannelsChannelIdVideosVideoIdLikesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['likes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['likes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['videos']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.channels>['videos']>['likes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['likes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsChannelIdVideosVideoIdLikesQueryKey>
  >({
    queryKey: getChannelsChannelIdVideosVideoIdLikesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .channels(params)
        .videos(params2)
        .likes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createChannelsChannelIdVideosVideoIdLikes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['likes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['likes']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.channels>[0],
  params2: () => Parameters<ReturnType<typeof client.channels>['videos']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['likes']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChannelsChannelIdVideosVideoIdLikesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.channels>['videos']>['likes']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getChannelsChannelIdVideosVideoIdLikesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getChannelsChannelIdVideosVideoIdPicturesQueryKey(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['videos']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.channels>['videos']>['pictures']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'channels',
    '/channels/{channel_id}/videos/{video_id}/pictures',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getChannelsChannelIdVideosVideoIdPicturesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['pictures']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['pictures']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['videos']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.channels>['videos']>['pictures']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['pictures']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsChannelIdVideosVideoIdPicturesQueryKey>
  >({
    queryKey: getChannelsChannelIdVideosVideoIdPicturesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .channels(params)
        .videos(params2)
        .pictures.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createChannelsChannelIdVideosVideoIdPictures<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['pictures']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['pictures']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.channels>[0],
  params2: () => Parameters<ReturnType<typeof client.channels>['videos']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.channels>['videos']>['pictures']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChannelsChannelIdVideosVideoIdPicturesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.channels>['videos']>['pictures']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getChannelsChannelIdVideosVideoIdPicturesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostChannelsChannelIdVideosVideoIdPicturesMutationKey() {
  return ['channels', '/channels/{channel_id}/videos/{video_id}/pictures', 'POST'] as const
}

export function getPostChannelsChannelIdVideosVideoIdPicturesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['pictures']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['videos']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['pictures']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.channels>['videos']>['pictures']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.channels>['videos']>['pictures']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsChannelIdVideosVideoIdPicturesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .channels(params)
        .videos(params2)
        .pictures.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostChannelsChannelIdVideosVideoIdPictures<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['pictures']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.channels>[0],
  params2: () => Parameters<ReturnType<typeof client.channels>['videos']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.channels>['videos']>['pictures']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.channels>['videos']>['pictures']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.channels>['videos']>['pictures']['post']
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
    const mutationDefaults = getPostChannelsChannelIdVideosVideoIdPicturesMutationOptions<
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

export function getChannelsChannelIdVideosVideoIdPrivacyUsersQueryKey(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['videos']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.channels>['videos']>['privacy']['users']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'channels',
    '/channels/{channel_id}/videos/{video_id}/privacy/users',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getChannelsChannelIdVideosVideoIdPrivacyUsersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.channels>['videos']>['privacy']['users']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.channels>['videos']>['privacy']['users']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['videos']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.channels>['videos']>['privacy']['users']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.channels>['videos']>['privacy']['users']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsChannelIdVideosVideoIdPrivacyUsersQueryKey>
  >({
    queryKey: getChannelsChannelIdVideosVideoIdPrivacyUsersQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .channels(params)
        .videos(params2)
        .privacy.users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createChannelsChannelIdVideosVideoIdPrivacyUsers<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.channels>['videos']>['privacy']['users']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.channels>['videos']>['privacy']['users']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.channels>[0],
  params2: () => Parameters<ReturnType<typeof client.channels>['videos']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.channels>['videos']>['privacy']['users']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChannelsChannelIdVideosVideoIdPrivacyUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.channels>['videos']>['privacy']['users']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getChannelsChannelIdVideosVideoIdPrivacyUsersQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutChannelsChannelIdVideosVideoIdPrivacyUsersMutationKey() {
  return ['channels', '/channels/{channel_id}/videos/{video_id}/privacy/users', 'PUT'] as const
}

export function getPutChannelsChannelIdVideosVideoIdPrivacyUsersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.channels>['videos']>['privacy']['users']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['videos']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.channels>['videos']>['privacy']['users']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.channels>['videos']>['privacy']['users']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.channels>['videos']>['privacy']['users']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChannelsChannelIdVideosVideoIdPrivacyUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .channels(params)
        .videos(params2)
        .privacy.users.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutChannelsChannelIdVideosVideoIdPrivacyUsers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.channels>['videos']>['privacy']['users']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.channels>[0],
  params2: () => Parameters<ReturnType<typeof client.channels>['videos']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.channels>['videos']>['privacy']['users']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.channels>['videos']>['privacy']['users']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.channels>['videos']>['privacy']['users']['put']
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
    const mutationDefaults = getPutChannelsChannelIdVideosVideoIdPrivacyUsersMutationOptions<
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

export function getChannelsChannelIdVideosVideoIdTexttracksQueryKey(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['videos']>[0],
) {
  return [
    'channels',
    '/channels/{channel_id}/videos/{video_id}/texttracks',
    params,
    params2,
  ] as const
}

export function getChannelsChannelIdVideosVideoIdTexttracksQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['texttracks']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['texttracks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['videos']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.channels>['videos']>['texttracks']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['texttracks']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsChannelIdVideosVideoIdTexttracksQueryKey>
  >({
    queryKey: getChannelsChannelIdVideosVideoIdTexttracksQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .channels(params)
        .videos(params2)
        .texttracks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createChannelsChannelIdVideosVideoIdTexttracks<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['texttracks']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['texttracks']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.channels>[0],
  params2: () => Parameters<ReturnType<typeof client.channels>['videos']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.channels>['videos']>['texttracks']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChannelsChannelIdVideosVideoIdTexttracksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.channels>['videos']>['texttracks']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getChannelsChannelIdVideosVideoIdTexttracksQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostChannelsChannelIdVideosVideoIdTexttracksMutationKey() {
  return ['channels', '/channels/{channel_id}/videos/{video_id}/texttracks', 'POST'] as const
}

export function getPostChannelsChannelIdVideosVideoIdTexttracksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['texttracks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['videos']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['texttracks']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.channels>['videos']>['texttracks']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.channels>['videos']>['texttracks']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsChannelIdVideosVideoIdTexttracksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .channels(params)
        .videos(params2)
        .texttracks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostChannelsChannelIdVideosVideoIdTexttracks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['videos']>['texttracks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.channels>[0],
  params2: () => Parameters<ReturnType<typeof client.channels>['videos']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.channels>['videos']>['texttracks']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.channels>['videos']>['texttracks']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.channels>['videos']>['texttracks']['post']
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
    const mutationDefaults = getPostChannelsChannelIdVideosVideoIdTexttracksMutationOptions<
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

export function getContentratingsQueryKey() {
  return ['contentratings', '/contentratings'] as const
}

export function getContentratingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.contentratings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contentratings.get>>['error'], null>,
>(options?: Parameters<typeof client.contentratings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.contentratings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getContentratingsQueryKey>
  >({
    queryKey: getContentratingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.contentratings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createContentratings<
  TData = Extract<Awaited<ReturnType<typeof client.contentratings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contentratings.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.contentratings.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getContentratingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contentratings.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getContentratingsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getCreativecommonsQueryKey() {
  return ['creativecommons', '/creativecommons'] as const
}

export function getCreativecommonsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.creativecommons.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.creativecommons.get>>['error'], null>,
>(options?: Parameters<typeof client.creativecommons.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.creativecommons.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCreativecommonsQueryKey>
  >({
    queryKey: getCreativecommonsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.creativecommons.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCreativecommons<
  TData = Extract<Awaited<ReturnType<typeof client.creativecommons.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.creativecommons.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.creativecommons.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCreativecommonsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.creativecommons.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCreativecommonsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGroupsQueryKey(options?: Parameters<typeof client.groups.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups', keyArgs] as const
}

export function getGroupsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.get>>['error'], null>,
>(options?: Parameters<typeof client.groups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsQueryKey>
  >({
    queryKey: getGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGroups<
  TData = Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.groups.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGroupsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostGroupsMutationKey() {
  return ['groups', '/groups', 'POST'] as const
}

export function getPostGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.groups.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.groups.post>[0]
      options?: Parameters<typeof client.groups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.groups.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.groups.post>[0]
            options?: Parameters<typeof client.groups.post>[1]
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
    const mutationDefaults = getPostGroupsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGroupsGroupIdQueryKey(params: Parameters<typeof client.groups>[0]) {
  return ['groups', '/groups/{group_id}', params] as const
}

export function getGroupsGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsGroupIdQueryKey>
  >({
    queryKey: getGroupsGroupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGroupsGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGroupsGroupIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGroupsGroupIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteGroupsGroupIdMutationKey() {
  return ['groups', '/groups/{group_id}', 'DELETE'] as const
}

export function getDeleteGroupsGroupIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.groups>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGroupsGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteGroupsGroupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.groups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.groups>['delete']>[1]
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
    const mutationDefaults = getDeleteGroupsGroupIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGroupsGroupIdUsersQueryKey(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{group_id}/users', params, keyArgs] as const
}

export function getGroupsGroupIdUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsGroupIdUsersQueryKey>
  >({
    queryKey: getGroupsGroupIdUsersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGroupsGroupIdUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['users']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGroupsGroupIdUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['users']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGroupsGroupIdUsersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getGroupsGroupIdVideosQueryKey(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['videos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{group_id}/videos', params, keyArgs] as const
}

export function getGroupsGroupIdVideosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['videos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['videos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['videos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsGroupIdVideosQueryKey>
  >({
    queryKey: getGroupsGroupIdVideosQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .videos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGroupsGroupIdVideos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['videos']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['videos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGroupsGroupIdVideosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['videos']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGroupsGroupIdVideosQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getGroupsGroupIdVideosVideoIdQueryKey(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['videos']>[0],
) {
  return ['groups', '/groups/{group_id}/videos/{video_id}', params, params2] as const
}

export function getGroupsGroupIdVideosVideoIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['videos']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['videos']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['videos']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.groups>['videos']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['videos']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsGroupIdVideosVideoIdQueryKey>
  >({
    queryKey: getGroupsGroupIdVideosVideoIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .videos(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGroupsGroupIdVideosVideoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['videos']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['videos']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.groups>[0],
  params2: () => Parameters<ReturnType<typeof client.groups>['videos']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['videos']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGroupsGroupIdVideosVideoIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.groups>['videos']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGroupsGroupIdVideosVideoIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutGroupsGroupIdVideosVideoIdMutationKey() {
  return ['groups', '/groups/{group_id}/videos/{video_id}', 'PUT'] as const
}

export function getPutGroupsGroupIdVideosVideoIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['videos']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['videos']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['videos']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.groups>['videos']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.groups>['videos']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGroupsGroupIdVideosVideoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).videos(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutGroupsGroupIdVideosVideoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['videos']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.groups>[0],
  params2: () => Parameters<ReturnType<typeof client.groups>['videos']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['videos']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.groups>['videos']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.groups>['videos']>['put']>[1]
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
    const mutationDefaults = getPutGroupsGroupIdVideosVideoIdMutationOptions<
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

export function getDeleteGroupsGroupIdVideosVideoIdMutationKey() {
  return ['groups', '/groups/{group_id}/videos/{video_id}', 'DELETE'] as const
}

export function getDeleteGroupsGroupIdVideosVideoIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['videos']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['videos']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['videos']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.groups>['videos']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.groups>['videos']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGroupsGroupIdVideosVideoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).videos(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteGroupsGroupIdVideosVideoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['videos']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.groups>[0],
  params2: () => Parameters<ReturnType<typeof client.groups>['videos']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['videos']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.groups>['videos']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.groups>['videos']>['delete']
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
    const mutationDefaults = getDeleteGroupsGroupIdVideosVideoIdMutationOptions<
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

export function getLanguagesQueryKey(options?: Parameters<typeof client.languages.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['languages', '/languages', keyArgs] as const
}

export function getLanguagesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.languages.get>>['error'], null>,
>(options?: Parameters<typeof client.languages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLanguagesQueryKey>
  >({
    queryKey: getLanguagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.languages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLanguages<
  TData = Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.languages.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLanguagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.languages.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLanguagesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMeQueryKey() {
  return ['me', '/me'] as const
}

export function getMeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(options?: Parameters<typeof client.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeQueryKey>
  >({
    queryKey: getMeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMe<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPatchMeMutationKey() {
  return ['me', '/me', 'PATCH'] as const
}

export function getPatchMeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.me.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.me.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.me.patch>[0]
      options?: Parameters<typeof client.me.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchMe<
  TError = Exclude<Awaited<ReturnType<typeof client.me.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.me.patch>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.me.patch>[0]
            options?: Parameters<typeof client.me.patch>[1]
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
    const mutationDefaults = getPatchMeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMeAlbumsQueryKey(options?: Parameters<typeof client.me.albums.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/albums', keyArgs] as const
}

export function getMeAlbumsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.albums.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.albums.get>>['error'], null>,
>(options?: Parameters<typeof client.me.albums.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.albums.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeAlbumsQueryKey>
  >({
    queryKey: getMeAlbumsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.albums.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMeAlbums<
  TData = Extract<Awaited<ReturnType<typeof client.me.albums.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.albums.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.albums.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMeAlbumsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.albums.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMeAlbumsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostMeAlbumsMutationKey() {
  return ['me', '/me/albums', 'POST'] as const
}

export function getPostMeAlbumsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.me.albums.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.me.albums.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.me.albums.post>[0]
      options?: Parameters<typeof client.me.albums.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMeAlbumsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.albums.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMeAlbums<
  TError = Exclude<Awaited<ReturnType<typeof client.me.albums.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.me.albums.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.me.albums.post>[0]
            options?: Parameters<typeof client.me.albums.post>[1]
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
    const mutationDefaults = getPostMeAlbumsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMeAlbumsAlbumIdQueryKey(params: Parameters<typeof client.me.albums>[0]) {
  return ['me', '/me/albums/{album_id}', params] as const
}

export function getMeAlbumsAlbumIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.albums>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.me.albums>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.me.albums>[0],
  options?: Parameters<ReturnType<typeof client.me.albums>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.albums>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeAlbumsAlbumIdQueryKey>
  >({
    queryKey: getMeAlbumsAlbumIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me
        .albums(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMeAlbumsAlbumId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.albums>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.me.albums>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.me.albums>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.albums>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMeAlbumsAlbumIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.me.albums>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMeAlbumsAlbumIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteMeAlbumsAlbumIdMutationKey() {
  return ['me', '/me/albums/{album_id}', 'DELETE'] as const
}

export function getDeleteMeAlbumsAlbumIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.albums>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.me.albums>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.albums>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.me.albums>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.me.albums>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMeAlbumsAlbumIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.albums(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteMeAlbumsAlbumId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.albums>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.me.albums>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.albums>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.me.albums>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.me.albums>['delete']>[1]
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
    const mutationDefaults = getDeleteMeAlbumsAlbumIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchMeAlbumsAlbumIdMutationKey() {
  return ['me', '/me/albums/{album_id}', 'PATCH'] as const
}

export function getPatchMeAlbumsAlbumIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.albums>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.me.albums>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.albums>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.me.albums>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.me.albums>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMeAlbumsAlbumIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.albums(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchMeAlbumsAlbumId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.albums>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.me.albums>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.albums>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.me.albums>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.me.albums>['patch']>[1]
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
    const mutationDefaults = getPatchMeAlbumsAlbumIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMeAlbumsAlbumIdVideosQueryKey(
  params: Parameters<typeof client.me.albums>[0],
  options?: Parameters<ReturnType<typeof client.me.albums>['videos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/albums/{album_id}/videos', params, keyArgs] as const
}

export function getMeAlbumsAlbumIdVideosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.albums>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.albums>['videos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.me.albums>[0],
  options?: Parameters<ReturnType<typeof client.me.albums>['videos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.albums>['videos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeAlbumsAlbumIdVideosQueryKey>
  >({
    queryKey: getMeAlbumsAlbumIdVideosQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me
        .albums(params)
        .videos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMeAlbumsAlbumIdVideos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.albums>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.albums>['videos']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.me.albums>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.albums>['videos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMeAlbumsAlbumIdVideosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.me.albums>['videos']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMeAlbumsAlbumIdVideosQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutMeAlbumsAlbumIdVideosMutationKey() {
  return ['me', '/me/albums/{album_id}/videos', 'PUT'] as const
}

export function getPutMeAlbumsAlbumIdVideosMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.albums>['videos']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.me.albums>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.albums>['videos']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.me.albums>['videos']['put']>[0]
      options?: Parameters<ReturnType<typeof client.me.albums>['videos']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMeAlbumsAlbumIdVideosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.albums(params).videos.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutMeAlbumsAlbumIdVideos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.albums>['videos']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.me.albums>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.albums>['videos']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.me.albums>['videos']['put']>[0]
            options?: Parameters<ReturnType<typeof client.me.albums>['videos']['put']>[1]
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
    const mutationDefaults = getPutMeAlbumsAlbumIdVideosMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMeAlbumsAlbumIdVideosVideoIdQueryKey(
  params: Parameters<typeof client.me.albums>[0],
  params2: Parameters<ReturnType<typeof client.me.albums>['videos']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.me.albums>['videos']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/albums/{album_id}/videos/{video_id}', params, params2, keyArgs] as const
}

export function getMeAlbumsAlbumIdVideosVideoIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.me.albums>['videos']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.me.albums>['videos']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.me.albums>[0],
  params2: Parameters<ReturnType<typeof client.me.albums>['videos']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.me.albums>['videos']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.me.albums>['videos']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeAlbumsAlbumIdVideosVideoIdQueryKey>
  >({
    queryKey: getMeAlbumsAlbumIdVideosVideoIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me
        .albums(params)
        .videos(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMeAlbumsAlbumIdVideosVideoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.me.albums>['videos']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.me.albums>['videos']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.me.albums>[0],
  params2: () => Parameters<ReturnType<typeof client.me.albums>['videos']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.me.albums>['videos']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMeAlbumsAlbumIdVideosVideoIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.me.albums>['videos']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMeAlbumsAlbumIdVideosVideoIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutMeAlbumsAlbumIdVideosVideoIdMutationKey() {
  return ['me', '/me/albums/{album_id}/videos/{video_id}', 'PUT'] as const
}

export function getPutMeAlbumsAlbumIdVideosVideoIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.me.albums>['videos']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.me.albums>[0],
  params2: Parameters<ReturnType<typeof client.me.albums>['videos']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.me.albums>['videos']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.me.albums>['videos']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.me.albums>['videos']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMeAlbumsAlbumIdVideosVideoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.albums(params).videos(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutMeAlbumsAlbumIdVideosVideoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.me.albums>['videos']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.me.albums>[0],
  params2: () => Parameters<ReturnType<typeof client.me.albums>['videos']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.me.albums>['videos']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.me.albums>['videos']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.me.albums>['videos']>['put']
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
    const mutationDefaults = getPutMeAlbumsAlbumIdVideosVideoIdMutationOptions<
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

export function getDeleteMeAlbumsAlbumIdVideosVideoIdMutationKey() {
  return ['me', '/me/albums/{album_id}/videos/{video_id}', 'DELETE'] as const
}

export function getDeleteMeAlbumsAlbumIdVideosVideoIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.me.albums>['videos']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.me.albums>[0],
  params2: Parameters<ReturnType<typeof client.me.albums>['videos']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.me.albums>['videos']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.me.albums>['videos']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.me.albums>['videos']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMeAlbumsAlbumIdVideosVideoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.albums(params).videos(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteMeAlbumsAlbumIdVideosVideoId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.me.albums>['videos']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.me.albums>[0],
  params2: () => Parameters<ReturnType<typeof client.me.albums>['videos']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.me.albums>['videos']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.me.albums>['videos']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.me.albums>['videos']>['delete']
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
    const mutationDefaults = getDeleteMeAlbumsAlbumIdVideosVideoIdMutationOptions<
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

export function getPostMeAlbumsAlbumIdVideosVideoIdSetAlbumThumbnailMutationKey() {
  return ['me', '/me/albums/{album_id}/videos/{video_id}/set_album_thumbnail', 'POST'] as const
}

export function getPostMeAlbumsAlbumIdVideosVideoIdSetAlbumThumbnailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.me.albums>['videos']>['set_album_thumbnail']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.me.albums>[0],
  params2: Parameters<ReturnType<typeof client.me.albums>['videos']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.me.albums>['videos']>['set_album_thumbnail']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.me.albums>['videos']>['set_album_thumbnail']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.me.albums>['videos']>['set_album_thumbnail']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMeAlbumsAlbumIdVideosVideoIdSetAlbumThumbnailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me
        .albums(params)
        .videos(params2)
        .set_album_thumbnail.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMeAlbumsAlbumIdVideosVideoIdSetAlbumThumbnail<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.me.albums>['videos']>['set_album_thumbnail']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.me.albums>[0],
  params2: () => Parameters<ReturnType<typeof client.me.albums>['videos']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.me.albums>['videos']
                >['set_album_thumbnail']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.me.albums>['videos']
              >['set_album_thumbnail']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.me.albums>['videos']
              >['set_album_thumbnail']['post']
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
    const mutationDefaults = getPostMeAlbumsAlbumIdVideosVideoIdSetAlbumThumbnailMutationOptions<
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

export function getMeAppearancesQueryKey(
  options?: Parameters<typeof client.me.appearances.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/appearances', keyArgs] as const
}

export function getMeAppearancesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.appearances.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.appearances.get>>['error'], null>,
>(options?: Parameters<typeof client.me.appearances.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.appearances.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeAppearancesQueryKey>
  >({
    queryKey: getMeAppearancesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.appearances.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMeAppearances<
  TData = Extract<Awaited<ReturnType<typeof client.me.appearances.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.appearances.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.appearances.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMeAppearancesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.appearances.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMeAppearancesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMeCategoriesQueryKey(options?: Parameters<typeof client.me.categories.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/categories', keyArgs] as const
}

export function getMeCategoriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.categories.get>>['error'], null>,
>(options?: Parameters<typeof client.me.categories.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.categories.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeCategoriesQueryKey>
  >({
    queryKey: getMeCategoriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMeCategories<
  TData = Extract<Awaited<ReturnType<typeof client.me.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.categories.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.categories.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMeCategoriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.categories.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMeCategoriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMeCategoriesCategoryQueryKey(
  params: Parameters<typeof client.me.categories>[0],
) {
  return ['me', '/me/categories/{category}', params] as const
}

export function getMeCategoriesCategoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.categories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.me.categories>[0],
  options?: Parameters<ReturnType<typeof client.me.categories>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.categories>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeCategoriesCategoryQueryKey>
  >({
    queryKey: getMeCategoriesCategoryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me
        .categories(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMeCategoriesCategory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.categories>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.me.categories>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.categories>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMeCategoriesCategoryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.me.categories>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMeCategoriesCategoryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutMeCategoriesCategoryMutationKey() {
  return ['me', '/me/categories/{category}', 'PUT'] as const
}

export function getPutMeCategoriesCategoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.categories>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.me.categories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.categories>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.me.categories>['put']>[0]
      options?: Parameters<ReturnType<typeof client.me.categories>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMeCategoriesCategoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.categories(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutMeCategoriesCategory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.categories>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.me.categories>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.categories>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.me.categories>['put']>[0]
            options?: Parameters<ReturnType<typeof client.me.categories>['put']>[1]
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
    const mutationDefaults = getPutMeCategoriesCategoryMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteMeCategoriesCategoryMutationKey() {
  return ['me', '/me/categories/{category}', 'DELETE'] as const
}

export function getDeleteMeCategoriesCategoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.categories>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.me.categories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.categories>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.me.categories>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.me.categories>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMeCategoriesCategoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.categories(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteMeCategoriesCategory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.categories>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.me.categories>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.categories>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.me.categories>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.me.categories>['delete']>[1]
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
    const mutationDefaults = getDeleteMeCategoriesCategoryMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMeChannelsQueryKey(options?: Parameters<typeof client.me.channels.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/channels', keyArgs] as const
}

export function getMeChannelsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.channels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.channels.get>>['error'], null>,
>(options?: Parameters<typeof client.me.channels.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.channels.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeChannelsQueryKey>
  >({
    queryKey: getMeChannelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.channels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMeChannels<
  TData = Extract<Awaited<ReturnType<typeof client.me.channels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.channels.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.channels.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMeChannelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.channels.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMeChannelsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMeChannelsChannelIdQueryKey(params: Parameters<typeof client.me.channels>[0]) {
  return ['me', '/me/channels/{channel_id}', params] as const
}

export function getMeChannelsChannelIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.channels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.channels>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.me.channels>[0],
  options?: Parameters<ReturnType<typeof client.me.channels>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.channels>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeChannelsChannelIdQueryKey>
  >({
    queryKey: getMeChannelsChannelIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me
        .channels(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMeChannelsChannelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.channels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.channels>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.me.channels>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.channels>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMeChannelsChannelIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.me.channels>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMeChannelsChannelIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutMeChannelsChannelIdMutationKey() {
  return ['me', '/me/channels/{channel_id}', 'PUT'] as const
}

export function getPutMeChannelsChannelIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.channels>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.me.channels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.channels>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.me.channels>['put']>[0]
      options?: Parameters<ReturnType<typeof client.me.channels>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMeChannelsChannelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.channels(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutMeChannelsChannelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.channels>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.me.channels>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.channels>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.me.channels>['put']>[0]
            options?: Parameters<ReturnType<typeof client.me.channels>['put']>[1]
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
    const mutationDefaults = getPutMeChannelsChannelIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteMeChannelsChannelIdMutationKey() {
  return ['me', '/me/channels/{channel_id}', 'DELETE'] as const
}

export function getDeleteMeChannelsChannelIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.channels>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.me.channels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.channels>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.me.channels>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.me.channels>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMeChannelsChannelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.channels(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteMeChannelsChannelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.channels>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.me.channels>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.channels>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.me.channels>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.me.channels>['delete']>[1]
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
    const mutationDefaults = getDeleteMeChannelsChannelIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMeCustomlogosQueryKey() {
  return ['me', '/me/customlogos'] as const
}

export function getMeCustomlogosQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.customlogos.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.customlogos.get>>['error'], null>,
>(options?: Parameters<typeof client.me.customlogos.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.customlogos.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeCustomlogosQueryKey>
  >({
    queryKey: getMeCustomlogosQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.customlogos.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMeCustomlogos<
  TData = Extract<Awaited<ReturnType<typeof client.me.customlogos.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.customlogos.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.customlogos.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMeCustomlogosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.customlogos.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMeCustomlogosQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostMeCustomlogosMutationKey() {
  return ['me', '/me/customlogos', 'POST'] as const
}

export function getPostMeCustomlogosMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.me.customlogos.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.me.customlogos.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.me.customlogos.post>[0]
      options?: Parameters<typeof client.me.customlogos.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMeCustomlogosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.customlogos.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMeCustomlogos<
  TError = Exclude<Awaited<ReturnType<typeof client.me.customlogos.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.me.customlogos.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.me.customlogos.post>[0]
            options?: Parameters<typeof client.me.customlogos.post>[1]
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
    const mutationDefaults = getPostMeCustomlogosMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMeCustomlogosLogoIdQueryKey(
  params: Parameters<typeof client.me.customlogos>[0],
) {
  return ['me', '/me/customlogos/{logo_id}', params] as const
}

export function getMeCustomlogosLogoIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.customlogos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.customlogos>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.me.customlogos>[0],
  options?: Parameters<ReturnType<typeof client.me.customlogos>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.customlogos>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeCustomlogosLogoIdQueryKey>
  >({
    queryKey: getMeCustomlogosLogoIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me
        .customlogos(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMeCustomlogosLogoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.customlogos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.customlogos>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.me.customlogos>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.customlogos>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMeCustomlogosLogoIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.me.customlogos>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMeCustomlogosLogoIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getMeFeedQueryKey(options?: Parameters<typeof client.me.feed.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/feed', keyArgs] as const
}

export function getMeFeedQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.feed.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.feed.get>>['error'], null>,
>(options?: Parameters<typeof client.me.feed.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.feed.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeFeedQueryKey>
  >({
    queryKey: getMeFeedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.feed.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMeFeed<
  TData = Extract<Awaited<ReturnType<typeof client.me.feed.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.feed.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.feed.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMeFeedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.feed.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMeFeedQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMeFollowersQueryKey(options?: Parameters<typeof client.me.followers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/followers', keyArgs] as const
}

export function getMeFollowersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.followers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.followers.get>>['error'], null>,
>(options?: Parameters<typeof client.me.followers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.followers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeFollowersQueryKey>
  >({
    queryKey: getMeFollowersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.followers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMeFollowers<
  TData = Extract<Awaited<ReturnType<typeof client.me.followers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.followers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.followers.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMeFollowersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.followers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMeFollowersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMeFollowingQueryKey(options?: Parameters<typeof client.me.following.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/following', keyArgs] as const
}

export function getMeFollowingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.following.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.following.get>>['error'], null>,
>(options?: Parameters<typeof client.me.following.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.following.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeFollowingQueryKey>
  >({
    queryKey: getMeFollowingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.following.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMeFollowing<
  TData = Extract<Awaited<ReturnType<typeof client.me.following.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.following.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.following.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMeFollowingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.following.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMeFollowingQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostMeFollowingMutationKey() {
  return ['me', '/me/following', 'POST'] as const
}

export function getPostMeFollowingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.me.following.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.me.following.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.me.following.post>[0]
      options?: Parameters<typeof client.me.following.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMeFollowingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.following.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMeFollowing<
  TError = Exclude<Awaited<ReturnType<typeof client.me.following.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.me.following.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.me.following.post>[0]
            options?: Parameters<typeof client.me.following.post>[1]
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
    const mutationDefaults = getPostMeFollowingMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMeFollowingFollowUserIdQueryKey(
  params: Parameters<typeof client.me.following>[0],
) {
  return ['me', '/me/following/{follow_user_id}', params] as const
}

export function getMeFollowingFollowUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.following>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.following>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.me.following>[0],
  options?: Parameters<ReturnType<typeof client.me.following>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.following>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeFollowingFollowUserIdQueryKey>
  >({
    queryKey: getMeFollowingFollowUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me
        .following(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMeFollowingFollowUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.following>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.following>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.me.following>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.following>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMeFollowingFollowUserIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.me.following>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMeFollowingFollowUserIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutMeFollowingFollowUserIdMutationKey() {
  return ['me', '/me/following/{follow_user_id}', 'PUT'] as const
}

export function getPutMeFollowingFollowUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.following>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.me.following>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.following>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.me.following>['put']>[0]
      options?: Parameters<ReturnType<typeof client.me.following>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMeFollowingFollowUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.following(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutMeFollowingFollowUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.following>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.me.following>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.following>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.me.following>['put']>[0]
            options?: Parameters<ReturnType<typeof client.me.following>['put']>[1]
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
    const mutationDefaults = getPutMeFollowingFollowUserIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteMeFollowingFollowUserIdMutationKey() {
  return ['me', '/me/following/{follow_user_id}', 'DELETE'] as const
}

export function getDeleteMeFollowingFollowUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.following>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.me.following>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.following>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.me.following>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.me.following>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMeFollowingFollowUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.following(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteMeFollowingFollowUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.following>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.me.following>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.following>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.me.following>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.me.following>['delete']>[1]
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
    const mutationDefaults = getDeleteMeFollowingFollowUserIdMutationOptions<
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

export function getMeGroupsQueryKey(options?: Parameters<typeof client.me.groups.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/groups', keyArgs] as const
}

export function getMeGroupsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.groups.get>>['error'], null>,
>(options?: Parameters<typeof client.me.groups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.groups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeGroupsQueryKey>
  >({
    queryKey: getMeGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMeGroups<
  TData = Extract<Awaited<ReturnType<typeof client.me.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.groups.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.groups.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMeGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.groups.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMeGroupsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMeGroupsGroupIdQueryKey(params: Parameters<typeof client.me.groups>[0]) {
  return ['me', '/me/groups/{group_id}', params] as const
}

export function getMeGroupsGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.me.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.me.groups>[0],
  options?: Parameters<ReturnType<typeof client.me.groups>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.groups>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeGroupsGroupIdQueryKey>
  >({
    queryKey: getMeGroupsGroupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me
        .groups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMeGroupsGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.me.groups>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.me.groups>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.groups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMeGroupsGroupIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.me.groups>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMeGroupsGroupIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutMeGroupsGroupIdMutationKey() {
  return ['me', '/me/groups/{group_id}', 'PUT'] as const
}

export function getPutMeGroupsGroupIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.me.groups>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.me.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.groups>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.me.groups>['put']>[0]
      options?: Parameters<ReturnType<typeof client.me.groups>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMeGroupsGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.groups(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutMeGroupsGroupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.me.groups>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.me.groups>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.groups>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.me.groups>['put']>[0]
            options?: Parameters<ReturnType<typeof client.me.groups>['put']>[1]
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
    const mutationDefaults = getPutMeGroupsGroupIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteMeGroupsGroupIdMutationKey() {
  return ['me', '/me/groups/{group_id}', 'DELETE'] as const
}

export function getDeleteMeGroupsGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.me.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.groups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.me.groups>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.me.groups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMeGroupsGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.groups(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteMeGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.me.groups>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.groups>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.me.groups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.me.groups>['delete']>[1]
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
    const mutationDefaults = getDeleteMeGroupsGroupIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMeLikesQueryKey(options?: Parameters<typeof client.me.likes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/likes', keyArgs] as const
}

export function getMeLikesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.likes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.likes.get>>['error'], null>,
>(options?: Parameters<typeof client.me.likes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.likes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeLikesQueryKey>
  >({
    queryKey: getMeLikesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.likes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMeLikes<
  TData = Extract<Awaited<ReturnType<typeof client.me.likes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.likes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.likes.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMeLikesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.likes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMeLikesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMeLikesVideoIdQueryKey(params: Parameters<typeof client.me.likes>[0]) {
  return ['me', '/me/likes/{video_id}', params] as const
}

export function getMeLikesVideoIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.likes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.me.likes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.me.likes>[0],
  options?: Parameters<ReturnType<typeof client.me.likes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.likes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeLikesVideoIdQueryKey>
  >({
    queryKey: getMeLikesVideoIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me
        .likes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMeLikesVideoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.likes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.me.likes>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.me.likes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.likes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMeLikesVideoIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.me.likes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMeLikesVideoIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutMeLikesVideoIdMutationKey() {
  return ['me', '/me/likes/{video_id}', 'PUT'] as const
}

export function getPutMeLikesVideoIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.me.likes>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.me.likes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.likes>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.me.likes>['put']>[0]
      options?: Parameters<ReturnType<typeof client.me.likes>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMeLikesVideoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.likes(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutMeLikesVideoId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.me.likes>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.me.likes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.likes>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.me.likes>['put']>[0]
            options?: Parameters<ReturnType<typeof client.me.likes>['put']>[1]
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
    const mutationDefaults = getPutMeLikesVideoIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteMeLikesVideoIdMutationKey() {
  return ['me', '/me/likes/{video_id}', 'DELETE'] as const
}

export function getDeleteMeLikesVideoIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.likes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.me.likes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.likes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.me.likes>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.me.likes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMeLikesVideoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.likes(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteMeLikesVideoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.likes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.me.likes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.likes>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.me.likes>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.me.likes>['delete']>[1]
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
    const mutationDefaults = getDeleteMeLikesVideoIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMeOndemandPagesQueryKey(
  options?: Parameters<typeof client.me.ondemand.pages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/ondemand/pages', keyArgs] as const
}

export function getMeOndemandPagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.me.ondemand.pages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.ondemand.pages.get>>['error'], null>,
>(options?: Parameters<typeof client.me.ondemand.pages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.ondemand.pages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeOndemandPagesQueryKey>
  >({
    queryKey: getMeOndemandPagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.ondemand.pages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMeOndemandPages<
  TData = Extract<
    Awaited<ReturnType<typeof client.me.ondemand.pages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.ondemand.pages.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.me.ondemand.pages.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMeOndemandPagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.ondemand.pages.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMeOndemandPagesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostMeOndemandPagesMutationKey() {
  return ['me', '/me/ondemand/pages', 'POST'] as const
}

export function getPostMeOndemandPagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.me.ondemand.pages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.me.ondemand.pages.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.me.ondemand.pages.post>[0]
      options?: Parameters<typeof client.me.ondemand.pages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMeOndemandPagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.ondemand.pages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMeOndemandPages<
  TError = Exclude<Awaited<ReturnType<typeof client.me.ondemand.pages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.me.ondemand.pages.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.me.ondemand.pages.post>[0]
            options?: Parameters<typeof client.me.ondemand.pages.post>[1]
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
    const mutationDefaults = getPostMeOndemandPagesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMeOndemandPurchasesQueryKey(
  options?: Parameters<typeof client.me.ondemand.purchases.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/ondemand/purchases', keyArgs] as const
}

export function getMeOndemandPurchasesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.me.ondemand.purchases.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.ondemand.purchases.get>>['error'], null>,
>(options?: Parameters<typeof client.me.ondemand.purchases.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.ondemand.purchases.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeOndemandPurchasesQueryKey>
  >({
    queryKey: getMeOndemandPurchasesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.ondemand.purchases.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMeOndemandPurchases<
  TData = Extract<
    Awaited<ReturnType<typeof client.me.ondemand.purchases.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.ondemand.purchases.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.me.ondemand.purchases.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMeOndemandPurchasesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.ondemand.purchases.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMeOndemandPurchasesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMeOndemandPurchasesOndemandIdQueryKey(
  params: Parameters<typeof client.me.ondemand.purchases>[0],
) {
  return ['me', '/me/ondemand/purchases/{ondemand_id}', params] as const
}

export function getMeOndemandPurchasesOndemandIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.ondemand.purchases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.ondemand.purchases>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.me.ondemand.purchases>[0],
  options?: Parameters<ReturnType<typeof client.me.ondemand.purchases>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.ondemand.purchases>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeOndemandPurchasesOndemandIdQueryKey>
  >({
    queryKey: getMeOndemandPurchasesOndemandIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.ondemand
        .purchases(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMeOndemandPurchasesOndemandId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.ondemand.purchases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.ondemand.purchases>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.me.ondemand.purchases>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.ondemand.purchases>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMeOndemandPurchasesOndemandIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.me.ondemand.purchases>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMeOndemandPurchasesOndemandIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getMePicturesQueryKey(options?: Parameters<typeof client.me.pictures.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/pictures', keyArgs] as const
}

export function getMePicturesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.pictures.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.pictures.get>>['error'], null>,
>(options?: Parameters<typeof client.me.pictures.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.pictures.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMePicturesQueryKey>
  >({
    queryKey: getMePicturesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.pictures.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMePictures<
  TData = Extract<Awaited<ReturnType<typeof client.me.pictures.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.pictures.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.pictures.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMePicturesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.pictures.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMePicturesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostMePicturesMutationKey() {
  return ['me', '/me/pictures', 'POST'] as const
}

export function getPostMePicturesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.me.pictures.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.me.pictures.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.me.pictures.post>[0]
      options?: Parameters<typeof client.me.pictures.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMePicturesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.pictures.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMePictures<
  TError = Exclude<Awaited<ReturnType<typeof client.me.pictures.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.me.pictures.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.me.pictures.post>[0]
            options?: Parameters<typeof client.me.pictures.post>[1]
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
    const mutationDefaults = getPostMePicturesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMePicturesPortraitsetIdQueryKey(
  params: Parameters<typeof client.me.pictures>[0],
) {
  return ['me', '/me/pictures/{portraitset_id}', params] as const
}

export function getMePicturesPortraitsetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.pictures>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.pictures>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.me.pictures>[0],
  options?: Parameters<ReturnType<typeof client.me.pictures>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.pictures>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMePicturesPortraitsetIdQueryKey>
  >({
    queryKey: getMePicturesPortraitsetIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me
        .pictures(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMePicturesPortraitsetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.pictures>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.pictures>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.me.pictures>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.pictures>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMePicturesPortraitsetIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.me.pictures>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMePicturesPortraitsetIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteMePicturesPortraitsetIdMutationKey() {
  return ['me', '/me/pictures/{portraitset_id}', 'DELETE'] as const
}

export function getDeleteMePicturesPortraitsetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.pictures>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.me.pictures>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.pictures>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.me.pictures>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.me.pictures>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMePicturesPortraitsetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.pictures(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteMePicturesPortraitsetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.pictures>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.me.pictures>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.pictures>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.me.pictures>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.me.pictures>['delete']>[1]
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
    const mutationDefaults = getDeleteMePicturesPortraitsetIdMutationOptions<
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

export function getPatchMePicturesPortraitsetIdMutationKey() {
  return ['me', '/me/pictures/{portraitset_id}', 'PATCH'] as const
}

export function getPatchMePicturesPortraitsetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.pictures>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.me.pictures>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.pictures>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.me.pictures>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.me.pictures>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMePicturesPortraitsetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.pictures(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchMePicturesPortraitsetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.pictures>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.me.pictures>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.pictures>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.me.pictures>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.me.pictures>['patch']>[1]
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
    const mutationDefaults = getPatchMePicturesPortraitsetIdMutationOptions<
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

export function getMePortfoliosQueryKey(options?: Parameters<typeof client.me.portfolios.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/portfolios', keyArgs] as const
}

export function getMePortfoliosQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.portfolios.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.portfolios.get>>['error'], null>,
>(options?: Parameters<typeof client.me.portfolios.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.portfolios.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMePortfoliosQueryKey>
  >({
    queryKey: getMePortfoliosQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.portfolios.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMePortfolios<
  TData = Extract<Awaited<ReturnType<typeof client.me.portfolios.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.portfolios.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.portfolios.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMePortfoliosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.portfolios.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMePortfoliosQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMePortfoliosPortfolioIdQueryKey(
  params: Parameters<typeof client.me.portfolios>[0],
) {
  return ['me', '/me/portfolios/{portfolio_id}', params] as const
}

export function getMePortfoliosPortfolioIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.portfolios>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.portfolios>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.me.portfolios>[0],
  options?: Parameters<ReturnType<typeof client.me.portfolios>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.portfolios>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMePortfoliosPortfolioIdQueryKey>
  >({
    queryKey: getMePortfoliosPortfolioIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me
        .portfolios(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMePortfoliosPortfolioId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.portfolios>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.portfolios>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.me.portfolios>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.portfolios>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMePortfoliosPortfolioIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.me.portfolios>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMePortfoliosPortfolioIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getMePortfoliosPortfolioIdVideosQueryKey(
  params: Parameters<typeof client.me.portfolios>[0],
  options?: Parameters<ReturnType<typeof client.me.portfolios>['videos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/portfolios/{portfolio_id}/videos', params, keyArgs] as const
}

export function getMePortfoliosPortfolioIdVideosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.portfolios>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.portfolios>['videos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.me.portfolios>[0],
  options?: Parameters<ReturnType<typeof client.me.portfolios>['videos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.portfolios>['videos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMePortfoliosPortfolioIdVideosQueryKey>
  >({
    queryKey: getMePortfoliosPortfolioIdVideosQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me
        .portfolios(params)
        .videos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMePortfoliosPortfolioIdVideos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.portfolios>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.portfolios>['videos']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.me.portfolios>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.portfolios>['videos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMePortfoliosPortfolioIdVideosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.me.portfolios>['videos']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMePortfoliosPortfolioIdVideosQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getMePortfoliosPortfolioIdVideosVideoIdQueryKey(
  params: Parameters<typeof client.me.portfolios>[0],
  params2: Parameters<ReturnType<typeof client.me.portfolios>['videos']>[0],
) {
  return ['me', '/me/portfolios/{portfolio_id}/videos/{video_id}', params, params2] as const
}

export function getMePortfoliosPortfolioIdVideosVideoIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.me.portfolios>['videos']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.me.portfolios>['videos']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.me.portfolios>[0],
  params2: Parameters<ReturnType<typeof client.me.portfolios>['videos']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.me.portfolios>['videos']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.me.portfolios>['videos']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMePortfoliosPortfolioIdVideosVideoIdQueryKey>
  >({
    queryKey: getMePortfoliosPortfolioIdVideosVideoIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me
        .portfolios(params)
        .videos(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMePortfoliosPortfolioIdVideosVideoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.me.portfolios>['videos']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.me.portfolios>['videos']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.me.portfolios>[0],
  params2: () => Parameters<ReturnType<typeof client.me.portfolios>['videos']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.me.portfolios>['videos']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMePortfoliosPortfolioIdVideosVideoIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.me.portfolios>['videos']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMePortfoliosPortfolioIdVideosVideoIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutMePortfoliosPortfolioIdVideosVideoIdMutationKey() {
  return ['me', '/me/portfolios/{portfolio_id}/videos/{video_id}', 'PUT'] as const
}

export function getPutMePortfoliosPortfolioIdVideosVideoIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.me.portfolios>['videos']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.me.portfolios>[0],
  params2: Parameters<ReturnType<typeof client.me.portfolios>['videos']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.me.portfolios>['videos']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.me.portfolios>['videos']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.me.portfolios>['videos']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMePortfoliosPortfolioIdVideosVideoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.portfolios(params).videos(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutMePortfoliosPortfolioIdVideosVideoId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.me.portfolios>['videos']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.me.portfolios>[0],
  params2: () => Parameters<ReturnType<typeof client.me.portfolios>['videos']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.me.portfolios>['videos']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.me.portfolios>['videos']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.me.portfolios>['videos']>['put']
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
    const mutationDefaults = getPutMePortfoliosPortfolioIdVideosVideoIdMutationOptions<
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

export function getDeleteMePortfoliosPortfolioIdVideosVideoIdMutationKey() {
  return ['me', '/me/portfolios/{portfolio_id}/videos/{video_id}', 'DELETE'] as const
}

export function getDeleteMePortfoliosPortfolioIdVideosVideoIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.me.portfolios>['videos']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.me.portfolios>[0],
  params2: Parameters<ReturnType<typeof client.me.portfolios>['videos']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.me.portfolios>['videos']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.me.portfolios>['videos']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.me.portfolios>['videos']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMePortfoliosPortfolioIdVideosVideoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me
        .portfolios(params)
        .videos(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteMePortfoliosPortfolioIdVideosVideoId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.me.portfolios>['videos']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.me.portfolios>[0],
  params2: () => Parameters<ReturnType<typeof client.me.portfolios>['videos']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.me.portfolios>['videos']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.me.portfolios>['videos']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.me.portfolios>['videos']>['delete']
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
    const mutationDefaults = getDeleteMePortfoliosPortfolioIdVideosVideoIdMutationOptions<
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

export function getMePresetsQueryKey(options?: Parameters<typeof client.me.presets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/presets', keyArgs] as const
}

export function getMePresetsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.presets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.presets.get>>['error'], null>,
>(options?: Parameters<typeof client.me.presets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.presets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMePresetsQueryKey>
  >({
    queryKey: getMePresetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.presets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMePresets<
  TData = Extract<Awaited<ReturnType<typeof client.me.presets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.presets.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.presets.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMePresetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.presets.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMePresetsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMePresetsPresetIdQueryKey(params: Parameters<typeof client.me.presets>[0]) {
  return ['me', '/me/presets/{preset_id}', params] as const
}

export function getMePresetsPresetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.presets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.me.presets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.me.presets>[0],
  options?: Parameters<ReturnType<typeof client.me.presets>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.presets>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMePresetsPresetIdQueryKey>
  >({
    queryKey: getMePresetsPresetIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me
        .presets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMePresetsPresetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.presets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.me.presets>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.me.presets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.presets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMePresetsPresetIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.me.presets>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMePresetsPresetIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPatchMePresetsPresetIdMutationKey() {
  return ['me', '/me/presets/{preset_id}', 'PATCH'] as const
}

export function getPatchMePresetsPresetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.presets>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.me.presets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.presets>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.me.presets>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.me.presets>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMePresetsPresetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.presets(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchMePresetsPresetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.presets>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.me.presets>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.presets>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.me.presets>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.me.presets>['patch']>[1]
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
    const mutationDefaults = getPatchMePresetsPresetIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMePresetsPresetIdVideosQueryKey(
  params: Parameters<typeof client.me.presets>[0],
  options?: Parameters<ReturnType<typeof client.me.presets>['videos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/presets/{preset_id}/videos', params, keyArgs] as const
}

export function getMePresetsPresetIdVideosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.presets>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.presets>['videos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.me.presets>[0],
  options?: Parameters<ReturnType<typeof client.me.presets>['videos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.presets>['videos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMePresetsPresetIdVideosQueryKey>
  >({
    queryKey: getMePresetsPresetIdVideosQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me
        .presets(params)
        .videos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMePresetsPresetIdVideos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.presets>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.presets>['videos']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.me.presets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.presets>['videos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMePresetsPresetIdVideosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.me.presets>['videos']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMePresetsPresetIdVideosQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getMeProjectsQueryKey(options?: Parameters<typeof client.me.projects.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/projects', keyArgs] as const
}

export function getMeProjectsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.projects.get>>['error'], null>,
>(options?: Parameters<typeof client.me.projects.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.projects.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeProjectsQueryKey>
  >({
    queryKey: getMeProjectsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMeProjects<
  TData = Extract<Awaited<ReturnType<typeof client.me.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.projects.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.projects.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMeProjectsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.projects.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMeProjectsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostMeProjectsMutationKey() {
  return ['me', '/me/projects', 'POST'] as const
}

export function getPostMeProjectsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.me.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.me.projects.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.me.projects.post>[0]
      options?: Parameters<typeof client.me.projects.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMeProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMeProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.me.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.me.projects.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.me.projects.post>[0]
            options?: Parameters<typeof client.me.projects.post>[1]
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
    const mutationDefaults = getPostMeProjectsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMeProjectsProjectIdQueryKey(params: Parameters<typeof client.me.projects>[0]) {
  return ['me', '/me/projects/{project_id}', params] as const
}

export function getMeProjectsProjectIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.projects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.me.projects>[0],
  options?: Parameters<ReturnType<typeof client.me.projects>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.projects>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeProjectsProjectIdQueryKey>
  >({
    queryKey: getMeProjectsProjectIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me
        .projects(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMeProjectsProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.projects>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.me.projects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.projects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMeProjectsProjectIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.me.projects>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMeProjectsProjectIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteMeProjectsProjectIdMutationKey() {
  return ['me', '/me/projects/{project_id}', 'DELETE'] as const
}

export function getDeleteMeProjectsProjectIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.me.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.projects>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.me.projects>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.me.projects>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMeProjectsProjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.projects(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteMeProjectsProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.me.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.projects>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.me.projects>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.me.projects>['delete']>[1]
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
    const mutationDefaults = getDeleteMeProjectsProjectIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchMeProjectsProjectIdMutationKey() {
  return ['me', '/me/projects/{project_id}', 'PATCH'] as const
}

export function getPatchMeProjectsProjectIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.projects>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.me.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.projects>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.me.projects>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.me.projects>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMeProjectsProjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.projects(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchMeProjectsProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.projects>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.me.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.projects>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.me.projects>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.me.projects>['patch']>[1]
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
    const mutationDefaults = getPatchMeProjectsProjectIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMeProjectsProjectIdVideosQueryKey(
  params: Parameters<typeof client.me.projects>[0],
  options?: Parameters<ReturnType<typeof client.me.projects>['videos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/projects/{project_id}/videos', params, keyArgs] as const
}

export function getMeProjectsProjectIdVideosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.projects>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.projects>['videos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.me.projects>[0],
  options?: Parameters<ReturnType<typeof client.me.projects>['videos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.projects>['videos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeProjectsProjectIdVideosQueryKey>
  >({
    queryKey: getMeProjectsProjectIdVideosQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me
        .projects(params)
        .videos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMeProjectsProjectIdVideos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.projects>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.projects>['videos']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.me.projects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.projects>['videos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMeProjectsProjectIdVideosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.me.projects>['videos']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMeProjectsProjectIdVideosQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutMeProjectsProjectIdVideosMutationKey() {
  return ['me', '/me/projects/{project_id}/videos', 'PUT'] as const
}

export function getPutMeProjectsProjectIdVideosMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.projects>['videos']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.me.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.projects>['videos']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.me.projects>['videos']['put']>[0]
      options: Parameters<ReturnType<typeof client.me.projects>['videos']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMeProjectsProjectIdVideosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.projects(params).videos.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutMeProjectsProjectIdVideos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.projects>['videos']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.me.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.projects>['videos']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.me.projects>['videos']['put']>[0]
            options: Parameters<ReturnType<typeof client.me.projects>['videos']['put']>[1]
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
    const mutationDefaults = getPutMeProjectsProjectIdVideosMutationOptions<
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

export function getDeleteMeProjectsProjectIdVideosMutationKey() {
  return ['me', '/me/projects/{project_id}/videos', 'DELETE'] as const
}

export function getDeleteMeProjectsProjectIdVideosMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.projects>['videos']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.me.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.projects>['videos']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.me.projects>['videos']['delete']>[0]
      options: Parameters<ReturnType<typeof client.me.projects>['videos']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMeProjectsProjectIdVideosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.projects(params).videos.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteMeProjectsProjectIdVideos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.projects>['videos']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.me.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.projects>['videos']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.me.projects>['videos']['delete']>[0]
            options: Parameters<ReturnType<typeof client.me.projects>['videos']['delete']>[1]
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
    const mutationDefaults = getDeleteMeProjectsProjectIdVideosMutationOptions<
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

export function getPutMeProjectsProjectIdVideosVideoIdMutationKey() {
  return ['me', '/me/projects/{project_id}/videos/{video_id}', 'PUT'] as const
}

export function getPutMeProjectsProjectIdVideosVideoIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.me.projects>['videos']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.me.projects>[0],
  params2: Parameters<ReturnType<typeof client.me.projects>['videos']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.me.projects>['videos']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.me.projects>['videos']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.me.projects>['videos']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMeProjectsProjectIdVideosVideoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.projects(params).videos(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutMeProjectsProjectIdVideosVideoId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.me.projects>['videos']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.me.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.me.projects>['videos']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.me.projects>['videos']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.me.projects>['videos']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.me.projects>['videos']>['put']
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
    const mutationDefaults = getPutMeProjectsProjectIdVideosVideoIdMutationOptions<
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

export function getDeleteMeProjectsProjectIdVideosVideoIdMutationKey() {
  return ['me', '/me/projects/{project_id}/videos/{video_id}', 'DELETE'] as const
}

export function getDeleteMeProjectsProjectIdVideosVideoIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.me.projects>['videos']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.me.projects>[0],
  params2: Parameters<ReturnType<typeof client.me.projects>['videos']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.me.projects>['videos']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.me.projects>['videos']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.me.projects>['videos']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMeProjectsProjectIdVideosVideoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.projects(params).videos(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteMeProjectsProjectIdVideosVideoId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.me.projects>['videos']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.me.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.me.projects>['videos']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.me.projects>['videos']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.me.projects>['videos']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.me.projects>['videos']>['delete']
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
    const mutationDefaults = getDeleteMeProjectsProjectIdVideosVideoIdMutationOptions<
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

export function getMeVideosQueryKey(options?: Parameters<typeof client.me.videos.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/videos', keyArgs] as const
}

export function getMeVideosQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.videos.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.videos.get>>['error'], null>,
>(options?: Parameters<typeof client.me.videos.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.videos.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeVideosQueryKey>
  >({
    queryKey: getMeVideosQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.videos.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMeVideos<
  TData = Extract<Awaited<ReturnType<typeof client.me.videos.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.videos.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.videos.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMeVideosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.videos.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMeVideosQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostMeVideosMutationKey() {
  return ['me', '/me/videos', 'POST'] as const
}

export function getPostMeVideosMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.me.videos.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.me.videos.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.me.videos.post>[0]
      options?: Parameters<typeof client.me.videos.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMeVideosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.videos.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMeVideos<
  TError = Exclude<Awaited<ReturnType<typeof client.me.videos.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.me.videos.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.me.videos.post>[0]
            options?: Parameters<typeof client.me.videos.post>[1]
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
    const mutationDefaults = getPostMeVideosMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMeVideosVideoIdQueryKey(params: Parameters<typeof client.me.videos>[0]) {
  return ['me', '/me/videos/{video_id}', params] as const
}

export function getMeVideosVideoIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.videos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.me.videos>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.me.videos>[0],
  options?: Parameters<ReturnType<typeof client.me.videos>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.videos>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeVideosVideoIdQueryKey>
  >({
    queryKey: getMeVideosVideoIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me
        .videos(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMeVideosVideoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.videos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.me.videos>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.me.videos>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.videos>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMeVideosVideoIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.me.videos>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMeVideosVideoIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getMeWatchedVideosQueryKey(
  options?: Parameters<typeof client.me.watched.videos.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/watched/videos', keyArgs] as const
}

export function getMeWatchedVideosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.me.watched.videos.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.watched.videos.get>>['error'], null>,
>(options?: Parameters<typeof client.me.watched.videos.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.watched.videos.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeWatchedVideosQueryKey>
  >({
    queryKey: getMeWatchedVideosQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.watched.videos.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMeWatchedVideos<
  TData = Extract<
    Awaited<ReturnType<typeof client.me.watched.videos.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.watched.videos.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.me.watched.videos.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMeWatchedVideosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.watched.videos.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMeWatchedVideosQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDeleteMeWatchedVideosMutationKey() {
  return ['me', '/me/watched/videos', 'DELETE'] as const
}

export function getDeleteMeWatchedVideosMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.me.watched.videos.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.me.watched.videos.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.me.watched.videos.delete>[0]
      options?: Parameters<typeof client.me.watched.videos.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMeWatchedVideosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.watched.videos.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteMeWatchedVideos<
  TError = Exclude<Awaited<ReturnType<typeof client.me.watched.videos.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.me.watched.videos.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.me.watched.videos.delete>[0]
            options?: Parameters<typeof client.me.watched.videos.delete>[1]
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
    const mutationDefaults = getDeleteMeWatchedVideosMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteMeWatchedVideosVideoIdMutationKey() {
  return ['me', '/me/watched/videos/{video_id}', 'DELETE'] as const
}

export function getDeleteMeWatchedVideosVideoIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.watched.videos>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.me.watched.videos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.watched.videos>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.me.watched.videos>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.me.watched.videos>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMeWatchedVideosVideoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.watched.videos(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteMeWatchedVideosVideoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.watched.videos>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.me.watched.videos>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.watched.videos>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.me.watched.videos>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.me.watched.videos>['delete']>[1]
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
    const mutationDefaults = getDeleteMeWatchedVideosVideoIdMutationOptions<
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

export function getMeWatchlaterQueryKey(options?: Parameters<typeof client.me.watchlater.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/watchlater', keyArgs] as const
}

export function getMeWatchlaterQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.watchlater.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.watchlater.get>>['error'], null>,
>(options?: Parameters<typeof client.me.watchlater.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.watchlater.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeWatchlaterQueryKey>
  >({
    queryKey: getMeWatchlaterQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.watchlater.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMeWatchlater<
  TData = Extract<Awaited<ReturnType<typeof client.me.watchlater.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.watchlater.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.watchlater.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMeWatchlaterQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.watchlater.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMeWatchlaterQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMeWatchlaterVideoIdQueryKey(params: Parameters<typeof client.me.watchlater>[0]) {
  return ['me', '/me/watchlater/{video_id}', params] as const
}

export function getMeWatchlaterVideoIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.watchlater>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.watchlater>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.me.watchlater>[0],
  options?: Parameters<ReturnType<typeof client.me.watchlater>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.watchlater>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeWatchlaterVideoIdQueryKey>
  >({
    queryKey: getMeWatchlaterVideoIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me
        .watchlater(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMeWatchlaterVideoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.watchlater>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.watchlater>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.me.watchlater>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.watchlater>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMeWatchlaterVideoIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.me.watchlater>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMeWatchlaterVideoIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutMeWatchlaterVideoIdMutationKey() {
  return ['me', '/me/watchlater/{video_id}', 'PUT'] as const
}

export function getPutMeWatchlaterVideoIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.watchlater>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.me.watchlater>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.watchlater>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.me.watchlater>['put']>[0]
      options?: Parameters<ReturnType<typeof client.me.watchlater>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMeWatchlaterVideoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.watchlater(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutMeWatchlaterVideoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.watchlater>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.me.watchlater>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.watchlater>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.me.watchlater>['put']>[0]
            options?: Parameters<ReturnType<typeof client.me.watchlater>['put']>[1]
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
    const mutationDefaults = getPutMeWatchlaterVideoIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteMeWatchlaterVideoIdMutationKey() {
  return ['me', '/me/watchlater/{video_id}', 'DELETE'] as const
}

export function getDeleteMeWatchlaterVideoIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.watchlater>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.me.watchlater>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.watchlater>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.me.watchlater>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.me.watchlater>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMeWatchlaterVideoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.watchlater(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteMeWatchlaterVideoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.watchlater>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.me.watchlater>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.watchlater>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.me.watchlater>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.me.watchlater>['delete']>[1]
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
    const mutationDefaults = getDeleteMeWatchlaterVideoIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOauthAccessTokenMutationKey() {
  return ['oauth', '/oauth/access_token', 'POST'] as const
}

export function getPostOauthAccessTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.access_token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth.access_token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.oauth.access_token.post>[0]
      options?: Parameters<typeof client.oauth.access_token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthAccessTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth.access_token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOauthAccessToken<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.access_token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.oauth.access_token.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.oauth.access_token.post>[0]
            options?: Parameters<typeof client.oauth.access_token.post>[1]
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
    const mutationDefaults = getPostOauthAccessTokenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOauthAuthorizeClientMutationKey() {
  return ['oauth', '/oauth/authorize/client', 'POST'] as const
}

export function getPostOauthAuthorizeClientMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.authorize.client.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.oauth.authorize.client.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.oauth.authorize.client.post>[0]
      options?: Parameters<typeof client.oauth.authorize.client.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthAuthorizeClientMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth.authorize.client.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOauthAuthorizeClient<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.authorize.client.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.oauth.authorize.client.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.oauth.authorize.client.post>[0]
            options?: Parameters<typeof client.oauth.authorize.client.post>[1]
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
    const mutationDefaults = getPostOauthAuthorizeClientMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOauthAuthorizeVimeoOauth1MutationKey() {
  return ['oauth', '/oauth/authorize/vimeo_oauth1', 'POST'] as const
}

export function getPostOauthAuthorizeVimeoOauth1MutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.oauth.authorize.vimeo_oauth1.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.oauth.authorize.vimeo_oauth1.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.oauth.authorize.vimeo_oauth1.post>[0]
      options?: Parameters<typeof client.oauth.authorize.vimeo_oauth1.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthAuthorizeVimeoOauth1MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth.authorize.vimeo_oauth1.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOauthAuthorizeVimeoOauth1<
  TError = Exclude<
    Awaited<ReturnType<typeof client.oauth.authorize.vimeo_oauth1.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.oauth.authorize.vimeo_oauth1.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.oauth.authorize.vimeo_oauth1.post>[0]
            options?: Parameters<typeof client.oauth.authorize.vimeo_oauth1.post>[1]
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
    const mutationDefaults = getPostOauthAuthorizeVimeoOauth1MutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOauthVerifyQueryKey() {
  return ['oauth', '/oauth/verify'] as const
}

export function getOauthVerifyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.oauth.verify.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.verify.get>>['error'], null>,
>(options?: Parameters<typeof client.oauth.verify.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.oauth.verify.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOauthVerifyQueryKey>
  >({
    queryKey: getOauthVerifyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.oauth.verify.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOauthVerify<
  TData = Extract<Awaited<ReturnType<typeof client.oauth.verify.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.verify.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.oauth.verify.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getOauthVerifyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.oauth.verify.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOauthVerifyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOndemandGenresQueryKey() {
  return ['ondemand', '/ondemand/genres'] as const
}

export function getOndemandGenresQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ondemand.genres.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ondemand.genres.get>>['error'], null>,
>(options?: Parameters<typeof client.ondemand.genres.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ondemand.genres.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOndemandGenresQueryKey>
  >({
    queryKey: getOndemandGenresQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ondemand.genres.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOndemandGenres<
  TData = Extract<Awaited<ReturnType<typeof client.ondemand.genres.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ondemand.genres.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ondemand.genres.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getOndemandGenresQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ondemand.genres.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOndemandGenresQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOndemandGenresGenreIdQueryKey(
  params: Parameters<typeof client.ondemand.genres>[0],
) {
  return ['ondemand', '/ondemand/genres/{genre_id}', params] as const
}

export function getOndemandGenresGenreIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.genres>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.genres>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ondemand.genres>[0],
  options?: Parameters<ReturnType<typeof client.ondemand.genres>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ondemand.genres>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOndemandGenresGenreIdQueryKey>
  >({
    queryKey: getOndemandGenresGenreIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ondemand
        .genres(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOndemandGenresGenreId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.genres>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.genres>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ondemand.genres>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ondemand.genres>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOndemandGenresGenreIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ondemand.genres>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOndemandGenresGenreIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOndemandGenresGenreIdPagesQueryKey(
  params: Parameters<typeof client.ondemand.genres>[0],
  options?: Parameters<ReturnType<typeof client.ondemand.genres>['pages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ondemand', '/ondemand/genres/{genre_id}/pages', params, keyArgs] as const
}

export function getOndemandGenresGenreIdPagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.genres>['pages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.genres>['pages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ondemand.genres>[0],
  options?: Parameters<ReturnType<typeof client.ondemand.genres>['pages']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ondemand.genres>['pages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOndemandGenresGenreIdPagesQueryKey>
  >({
    queryKey: getOndemandGenresGenreIdPagesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ondemand
        .genres(params)
        .pages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOndemandGenresGenreIdPages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.genres>['pages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.genres>['pages']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ondemand.genres>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ondemand.genres>['pages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOndemandGenresGenreIdPagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ondemand.genres>['pages']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOndemandGenresGenreIdPagesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOndemandGenresGenreIdPagesOndemandIdQueryKey(
  params: Parameters<typeof client.ondemand.genres>[0],
  params2: Parameters<ReturnType<typeof client.ondemand.genres>['pages']>[0],
) {
  return ['ondemand', '/ondemand/genres/{genre_id}/pages/{ondemand_id}', params, params2] as const
}

export function getOndemandGenresGenreIdPagesOndemandIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ondemand.genres>['pages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ondemand.genres>['pages']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ondemand.genres>[0],
  params2: Parameters<ReturnType<typeof client.ondemand.genres>['pages']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.ondemand.genres>['pages']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ondemand.genres>['pages']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOndemandGenresGenreIdPagesOndemandIdQueryKey>
  >({
    queryKey: getOndemandGenresGenreIdPagesOndemandIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ondemand
        .genres(params)
        .pages(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOndemandGenresGenreIdPagesOndemandId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ondemand.genres>['pages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ondemand.genres>['pages']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ondemand.genres>[0],
  params2: () => Parameters<ReturnType<typeof client.ondemand.genres>['pages']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ondemand.genres>['pages']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOndemandGenresGenreIdPagesOndemandIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ondemand.genres>['pages']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOndemandGenresGenreIdPagesOndemandIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOndemandPagesOndemandIdQueryKey(
  params: Parameters<typeof client.ondemand.pages>[0],
) {
  return ['ondemand', '/ondemand/pages/{ondemand_id}', params] as const
}

export function getOndemandPagesOndemandIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ondemand.pages>[0],
  options?: Parameters<ReturnType<typeof client.ondemand.pages>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOndemandPagesOndemandIdQueryKey>
  >({
    queryKey: getOndemandPagesOndemandIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ondemand
        .pages(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOndemandPagesOndemandId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ondemand.pages>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOndemandPagesOndemandIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ondemand.pages>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOndemandPagesOndemandIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteOndemandPagesOndemandIdMutationKey() {
  return ['ondemand', '/ondemand/pages/{ondemand_id}', 'DELETE'] as const
}

export function getDeleteOndemandPagesOndemandIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ondemand.pages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ondemand.pages>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.ondemand.pages>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOndemandPagesOndemandIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ondemand.pages(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOndemandPagesOndemandId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ondemand.pages>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.ondemand.pages>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.ondemand.pages>['delete']>[1]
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
    const mutationDefaults = getDeleteOndemandPagesOndemandIdMutationOptions<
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

export function getPatchOndemandPagesOndemandIdMutationKey() {
  return ['ondemand', '/ondemand/pages/{ondemand_id}', 'PATCH'] as const
}

export function getPatchOndemandPagesOndemandIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ondemand.pages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ondemand.pages>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.ondemand.pages>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOndemandPagesOndemandIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ondemand.pages(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchOndemandPagesOndemandId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ondemand.pages>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.ondemand.pages>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.ondemand.pages>['patch']>[1]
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
    const mutationDefaults = getPatchOndemandPagesOndemandIdMutationOptions<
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

export function getOndemandPagesOndemandIdBackgroundsQueryKey(
  params: Parameters<typeof client.ondemand.pages>[0],
  options?: Parameters<ReturnType<typeof client.ondemand.pages>['backgrounds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ondemand', '/ondemand/pages/{ondemand_id}/backgrounds', params, keyArgs] as const
}

export function getOndemandPagesOndemandIdBackgroundsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['backgrounds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['backgrounds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ondemand.pages>[0],
  options?: Parameters<ReturnType<typeof client.ondemand.pages>['backgrounds']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['backgrounds']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOndemandPagesOndemandIdBackgroundsQueryKey>
  >({
    queryKey: getOndemandPagesOndemandIdBackgroundsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ondemand
        .pages(params)
        .backgrounds.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOndemandPagesOndemandIdBackgrounds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['backgrounds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['backgrounds']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ondemand.pages>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['backgrounds']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOndemandPagesOndemandIdBackgroundsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ondemand.pages>['backgrounds']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOndemandPagesOndemandIdBackgroundsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostOndemandPagesOndemandIdBackgroundsMutationKey() {
  return ['ondemand', '/ondemand/pages/{ondemand_id}/backgrounds', 'POST'] as const
}

export function getPostOndemandPagesOndemandIdBackgroundsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['backgrounds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ondemand.pages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['backgrounds']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ondemand.pages>['backgrounds']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ondemand.pages>['backgrounds']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOndemandPagesOndemandIdBackgroundsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ondemand.pages(params).backgrounds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOndemandPagesOndemandIdBackgrounds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['backgrounds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ondemand.pages>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['backgrounds']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.ondemand.pages>['backgrounds']['post']>[0]
            options?: Parameters<ReturnType<typeof client.ondemand.pages>['backgrounds']['post']>[1]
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
    const mutationDefaults = getPostOndemandPagesOndemandIdBackgroundsMutationOptions<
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

export function getOndemandPagesOndemandIdBackgroundsBackgroundIdQueryKey(
  params: Parameters<typeof client.ondemand.pages>[0],
  params2: Parameters<ReturnType<typeof client.ondemand.pages>['backgrounds']>[0],
) {
  return [
    'ondemand',
    '/ondemand/pages/{ondemand_id}/backgrounds/{background_id}',
    params,
    params2,
  ] as const
}

export function getOndemandPagesOndemandIdBackgroundsBackgroundIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['backgrounds']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['backgrounds']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ondemand.pages>[0],
  params2: Parameters<ReturnType<typeof client.ondemand.pages>['backgrounds']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ondemand.pages>['backgrounds']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['backgrounds']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOndemandPagesOndemandIdBackgroundsBackgroundIdQueryKey>
  >({
    queryKey: getOndemandPagesOndemandIdBackgroundsBackgroundIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ondemand
        .pages(params)
        .backgrounds(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOndemandPagesOndemandIdBackgroundsBackgroundId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['backgrounds']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['backgrounds']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ondemand.pages>[0],
  params2: () => Parameters<ReturnType<typeof client.ondemand.pages>['backgrounds']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['backgrounds']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOndemandPagesOndemandIdBackgroundsBackgroundIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ondemand.pages>['backgrounds']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOndemandPagesOndemandIdBackgroundsBackgroundIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteOndemandPagesOndemandIdBackgroundsBackgroundIdMutationKey() {
  return [
    'ondemand',
    '/ondemand/pages/{ondemand_id}/backgrounds/{background_id}',
    'DELETE',
  ] as const
}

export function getDeleteOndemandPagesOndemandIdBackgroundsBackgroundIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['backgrounds']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ondemand.pages>[0],
  params2: Parameters<ReturnType<typeof client.ondemand.pages>['backgrounds']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['backgrounds']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.ondemand.pages>['backgrounds']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.ondemand.pages>['backgrounds']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOndemandPagesOndemandIdBackgroundsBackgroundIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ondemand
        .pages(params)
        .backgrounds(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOndemandPagesOndemandIdBackgroundsBackgroundId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['backgrounds']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ondemand.pages>[0],
  params2: () => Parameters<ReturnType<typeof client.ondemand.pages>['backgrounds']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.ondemand.pages>['backgrounds']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.ondemand.pages>['backgrounds']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.ondemand.pages>['backgrounds']>['delete']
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
    const mutationDefaults = getDeleteOndemandPagesOndemandIdBackgroundsBackgroundIdMutationOptions<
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

export function getPatchOndemandPagesOndemandIdBackgroundsBackgroundIdMutationKey() {
  return ['ondemand', '/ondemand/pages/{ondemand_id}/backgrounds/{background_id}', 'PATCH'] as const
}

export function getPatchOndemandPagesOndemandIdBackgroundsBackgroundIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['backgrounds']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ondemand.pages>[0],
  params2: Parameters<ReturnType<typeof client.ondemand.pages>['backgrounds']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['backgrounds']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.ondemand.pages>['backgrounds']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.ondemand.pages>['backgrounds']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOndemandPagesOndemandIdBackgroundsBackgroundIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ondemand
        .pages(params)
        .backgrounds(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchOndemandPagesOndemandIdBackgroundsBackgroundId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['backgrounds']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ondemand.pages>[0],
  params2: () => Parameters<ReturnType<typeof client.ondemand.pages>['backgrounds']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.ondemand.pages>['backgrounds']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.ondemand.pages>['backgrounds']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.ondemand.pages>['backgrounds']>['patch']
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
    const mutationDefaults = getPatchOndemandPagesOndemandIdBackgroundsBackgroundIdMutationOptions<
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

export function getOndemandPagesOndemandIdGenresQueryKey(
  params: Parameters<typeof client.ondemand.pages>[0],
) {
  return ['ondemand', '/ondemand/pages/{ondemand_id}/genres', params] as const
}

export function getOndemandPagesOndemandIdGenresQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['genres']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['genres']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ondemand.pages>[0],
  options?: Parameters<ReturnType<typeof client.ondemand.pages>['genres']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['genres']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOndemandPagesOndemandIdGenresQueryKey>
  >({
    queryKey: getOndemandPagesOndemandIdGenresQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ondemand
        .pages(params)
        .genres.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOndemandPagesOndemandIdGenres<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['genres']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['genres']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ondemand.pages>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['genres']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOndemandPagesOndemandIdGenresQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ondemand.pages>['genres']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOndemandPagesOndemandIdGenresQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOndemandPagesOndemandIdGenresGenreIdQueryKey(
  params: Parameters<typeof client.ondemand.pages>[0],
  params2: Parameters<ReturnType<typeof client.ondemand.pages>['genres']>[0],
) {
  return ['ondemand', '/ondemand/pages/{ondemand_id}/genres/{genre_id}', params, params2] as const
}

export function getOndemandPagesOndemandIdGenresGenreIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['genres']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['genres']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ondemand.pages>[0],
  params2: Parameters<ReturnType<typeof client.ondemand.pages>['genres']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.ondemand.pages>['genres']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['genres']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOndemandPagesOndemandIdGenresGenreIdQueryKey>
  >({
    queryKey: getOndemandPagesOndemandIdGenresGenreIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ondemand
        .pages(params)
        .genres(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOndemandPagesOndemandIdGenresGenreId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['genres']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['genres']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ondemand.pages>[0],
  params2: () => Parameters<ReturnType<typeof client.ondemand.pages>['genres']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['genres']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOndemandPagesOndemandIdGenresGenreIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ondemand.pages>['genres']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOndemandPagesOndemandIdGenresGenreIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutOndemandPagesOndemandIdGenresGenreIdMutationKey() {
  return ['ondemand', '/ondemand/pages/{ondemand_id}/genres/{genre_id}', 'PUT'] as const
}

export function getPutOndemandPagesOndemandIdGenresGenreIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['genres']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ondemand.pages>[0],
  params2: Parameters<ReturnType<typeof client.ondemand.pages>['genres']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['genres']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.ondemand.pages>['genres']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.ondemand.pages>['genres']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOndemandPagesOndemandIdGenresGenreIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ondemand.pages(params).genres(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOndemandPagesOndemandIdGenresGenreId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['genres']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ondemand.pages>[0],
  params2: () => Parameters<ReturnType<typeof client.ondemand.pages>['genres']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['genres']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.ondemand.pages>['genres']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.ondemand.pages>['genres']>['put']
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
    const mutationDefaults = getPutOndemandPagesOndemandIdGenresGenreIdMutationOptions<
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

export function getDeleteOndemandPagesOndemandIdGenresGenreIdMutationKey() {
  return ['ondemand', '/ondemand/pages/{ondemand_id}/genres/{genre_id}', 'DELETE'] as const
}

export function getDeleteOndemandPagesOndemandIdGenresGenreIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['genres']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ondemand.pages>[0],
  params2: Parameters<ReturnType<typeof client.ondemand.pages>['genres']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['genres']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.ondemand.pages>['genres']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.ondemand.pages>['genres']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOndemandPagesOndemandIdGenresGenreIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ondemand
        .pages(params)
        .genres(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOndemandPagesOndemandIdGenresGenreId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['genres']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ondemand.pages>[0],
  params2: () => Parameters<ReturnType<typeof client.ondemand.pages>['genres']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['genres']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.ondemand.pages>['genres']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.ondemand.pages>['genres']>['delete']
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
    const mutationDefaults = getDeleteOndemandPagesOndemandIdGenresGenreIdMutationOptions<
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

export function getOndemandPagesOndemandIdLikesQueryKey(
  params: Parameters<typeof client.ondemand.pages>[0],
  options?: Parameters<ReturnType<typeof client.ondemand.pages>['likes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ondemand', '/ondemand/pages/{ondemand_id}/likes', params, keyArgs] as const
}

export function getOndemandPagesOndemandIdLikesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['likes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['likes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ondemand.pages>[0],
  options?: Parameters<ReturnType<typeof client.ondemand.pages>['likes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['likes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOndemandPagesOndemandIdLikesQueryKey>
  >({
    queryKey: getOndemandPagesOndemandIdLikesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ondemand
        .pages(params)
        .likes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOndemandPagesOndemandIdLikes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['likes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['likes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ondemand.pages>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['likes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOndemandPagesOndemandIdLikesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ondemand.pages>['likes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOndemandPagesOndemandIdLikesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOndemandPagesOndemandIdPicturesQueryKey(
  params: Parameters<typeof client.ondemand.pages>[0],
  options?: Parameters<ReturnType<typeof client.ondemand.pages>['pictures']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ondemand', '/ondemand/pages/{ondemand_id}/pictures', params, keyArgs] as const
}

export function getOndemandPagesOndemandIdPicturesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['pictures']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['pictures']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ondemand.pages>[0],
  options?: Parameters<ReturnType<typeof client.ondemand.pages>['pictures']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['pictures']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOndemandPagesOndemandIdPicturesQueryKey>
  >({
    queryKey: getOndemandPagesOndemandIdPicturesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ondemand
        .pages(params)
        .pictures.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOndemandPagesOndemandIdPictures<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['pictures']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['pictures']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ondemand.pages>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['pictures']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOndemandPagesOndemandIdPicturesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ondemand.pages>['pictures']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOndemandPagesOndemandIdPicturesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostOndemandPagesOndemandIdPicturesMutationKey() {
  return ['ondemand', '/ondemand/pages/{ondemand_id}/pictures', 'POST'] as const
}

export function getPostOndemandPagesOndemandIdPicturesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['pictures']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ondemand.pages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['pictures']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ondemand.pages>['pictures']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ondemand.pages>['pictures']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOndemandPagesOndemandIdPicturesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ondemand.pages(params).pictures.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOndemandPagesOndemandIdPictures<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['pictures']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ondemand.pages>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['pictures']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.ondemand.pages>['pictures']['post']>[0]
            options?: Parameters<ReturnType<typeof client.ondemand.pages>['pictures']['post']>[1]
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
    const mutationDefaults = getPostOndemandPagesOndemandIdPicturesMutationOptions<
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

export function getOndemandPagesOndemandIdPicturesPosterIdQueryKey(
  params: Parameters<typeof client.ondemand.pages>[0],
  params2: Parameters<ReturnType<typeof client.ondemand.pages>['pictures']>[0],
) {
  return [
    'ondemand',
    '/ondemand/pages/{ondemand_id}/pictures/{poster_id}',
    params,
    params2,
  ] as const
}

export function getOndemandPagesOndemandIdPicturesPosterIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['pictures']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['pictures']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ondemand.pages>[0],
  params2: Parameters<ReturnType<typeof client.ondemand.pages>['pictures']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.ondemand.pages>['pictures']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['pictures']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOndemandPagesOndemandIdPicturesPosterIdQueryKey>
  >({
    queryKey: getOndemandPagesOndemandIdPicturesPosterIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ondemand
        .pages(params)
        .pictures(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOndemandPagesOndemandIdPicturesPosterId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['pictures']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['pictures']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ondemand.pages>[0],
  params2: () => Parameters<ReturnType<typeof client.ondemand.pages>['pictures']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['pictures']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOndemandPagesOndemandIdPicturesPosterIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ondemand.pages>['pictures']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOndemandPagesOndemandIdPicturesPosterIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPatchOndemandPagesOndemandIdPicturesPosterIdMutationKey() {
  return ['ondemand', '/ondemand/pages/{ondemand_id}/pictures/{poster_id}', 'PATCH'] as const
}

export function getPatchOndemandPagesOndemandIdPicturesPosterIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['pictures']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ondemand.pages>[0],
  params2: Parameters<ReturnType<typeof client.ondemand.pages>['pictures']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['pictures']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.ondemand.pages>['pictures']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.ondemand.pages>['pictures']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOndemandPagesOndemandIdPicturesPosterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ondemand
        .pages(params)
        .pictures(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchOndemandPagesOndemandIdPicturesPosterId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['pictures']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ondemand.pages>[0],
  params2: () => Parameters<ReturnType<typeof client.ondemand.pages>['pictures']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['pictures']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.ondemand.pages>['pictures']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.ondemand.pages>['pictures']>['patch']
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
    const mutationDefaults = getPatchOndemandPagesOndemandIdPicturesPosterIdMutationOptions<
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

export function getOndemandPagesOndemandIdPromotionsQueryKey(
  params: Parameters<typeof client.ondemand.pages>[0],
  options: Parameters<ReturnType<typeof client.ondemand.pages>['promotions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ondemand', '/ondemand/pages/{ondemand_id}/promotions', params, keyArgs] as const
}

export function getOndemandPagesOndemandIdPromotionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['promotions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['promotions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ondemand.pages>[0],
  options: Parameters<ReturnType<typeof client.ondemand.pages>['promotions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['promotions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOndemandPagesOndemandIdPromotionsQueryKey>
  >({
    queryKey: getOndemandPagesOndemandIdPromotionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ondemand
        .pages(params)
        .promotions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOndemandPagesOndemandIdPromotions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['promotions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['promotions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ondemand.pages>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['promotions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOndemandPagesOndemandIdPromotionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ondemand.pages>['promotions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOndemandPagesOndemandIdPromotionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostOndemandPagesOndemandIdPromotionsMutationKey() {
  return ['ondemand', '/ondemand/pages/{ondemand_id}/promotions', 'POST'] as const
}

export function getPostOndemandPagesOndemandIdPromotionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['promotions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ondemand.pages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['promotions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ondemand.pages>['promotions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ondemand.pages>['promotions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOndemandPagesOndemandIdPromotionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ondemand.pages(params).promotions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOndemandPagesOndemandIdPromotions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['promotions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ondemand.pages>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['promotions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.ondemand.pages>['promotions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.ondemand.pages>['promotions']['post']>[1]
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
    const mutationDefaults = getPostOndemandPagesOndemandIdPromotionsMutationOptions<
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

export function getOndemandPagesOndemandIdPromotionsPromotionIdQueryKey(
  params: Parameters<typeof client.ondemand.pages>[0],
  params2: Parameters<ReturnType<typeof client.ondemand.pages>['promotions']>[0],
) {
  return [
    'ondemand',
    '/ondemand/pages/{ondemand_id}/promotions/{promotion_id}',
    params,
    params2,
  ] as const
}

export function getOndemandPagesOndemandIdPromotionsPromotionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['promotions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['promotions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ondemand.pages>[0],
  params2: Parameters<ReturnType<typeof client.ondemand.pages>['promotions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ondemand.pages>['promotions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['promotions']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOndemandPagesOndemandIdPromotionsPromotionIdQueryKey>
  >({
    queryKey: getOndemandPagesOndemandIdPromotionsPromotionIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ondemand
        .pages(params)
        .promotions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOndemandPagesOndemandIdPromotionsPromotionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['promotions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['promotions']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ondemand.pages>[0],
  params2: () => Parameters<ReturnType<typeof client.ondemand.pages>['promotions']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['promotions']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOndemandPagesOndemandIdPromotionsPromotionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ondemand.pages>['promotions']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOndemandPagesOndemandIdPromotionsPromotionIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteOndemandPagesOndemandIdPromotionsPromotionIdMutationKey() {
  return ['ondemand', '/ondemand/pages/{ondemand_id}/promotions/{promotion_id}', 'DELETE'] as const
}

export function getDeleteOndemandPagesOndemandIdPromotionsPromotionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['promotions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ondemand.pages>[0],
  params2: Parameters<ReturnType<typeof client.ondemand.pages>['promotions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['promotions']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.ondemand.pages>['promotions']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.ondemand.pages>['promotions']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOndemandPagesOndemandIdPromotionsPromotionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ondemand
        .pages(params)
        .promotions(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOndemandPagesOndemandIdPromotionsPromotionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['promotions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ondemand.pages>[0],
  params2: () => Parameters<ReturnType<typeof client.ondemand.pages>['promotions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.ondemand.pages>['promotions']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.ondemand.pages>['promotions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.ondemand.pages>['promotions']>['delete']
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
    const mutationDefaults = getDeleteOndemandPagesOndemandIdPromotionsPromotionIdMutationOptions<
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

export function getOndemandPagesOndemandIdPromotionsPromotionIdCodesQueryKey(
  params: Parameters<typeof client.ondemand.pages>[0],
  params2: Parameters<ReturnType<typeof client.ondemand.pages>['promotions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ondemand.pages>['promotions']>['codes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ondemand',
    '/ondemand/pages/{ondemand_id}/promotions/{promotion_id}/codes',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getOndemandPagesOndemandIdPromotionsPromotionIdCodesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['promotions']>['codes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['promotions']>['codes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ondemand.pages>[0],
  params2: Parameters<ReturnType<typeof client.ondemand.pages>['promotions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ondemand.pages>['promotions']>['codes']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.ondemand.pages>['promotions']>['codes']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOndemandPagesOndemandIdPromotionsPromotionIdCodesQueryKey>
  >({
    queryKey: getOndemandPagesOndemandIdPromotionsPromotionIdCodesQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ondemand
        .pages(params)
        .promotions(params2)
        .codes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOndemandPagesOndemandIdPromotionsPromotionIdCodes<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['promotions']>['codes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['promotions']>['codes']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ondemand.pages>[0],
  params2: () => Parameters<ReturnType<typeof client.ondemand.pages>['promotions']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.ondemand.pages>['promotions']>['codes']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOndemandPagesOndemandIdPromotionsPromotionIdCodesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ondemand.pages>['promotions']>['codes']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOndemandPagesOndemandIdPromotionsPromotionIdCodesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOndemandPagesOndemandIdRegionsQueryKey(
  params: Parameters<typeof client.ondemand.pages>[0],
) {
  return ['ondemand', '/ondemand/pages/{ondemand_id}/regions', params] as const
}

export function getOndemandPagesOndemandIdRegionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['regions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['regions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ondemand.pages>[0],
  options?: Parameters<ReturnType<typeof client.ondemand.pages>['regions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['regions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOndemandPagesOndemandIdRegionsQueryKey>
  >({
    queryKey: getOndemandPagesOndemandIdRegionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ondemand
        .pages(params)
        .regions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOndemandPagesOndemandIdRegions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['regions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['regions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ondemand.pages>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['regions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOndemandPagesOndemandIdRegionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ondemand.pages>['regions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOndemandPagesOndemandIdRegionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutOndemandPagesOndemandIdRegionsMutationKey() {
  return ['ondemand', '/ondemand/pages/{ondemand_id}/regions', 'PUT'] as const
}

export function getPutOndemandPagesOndemandIdRegionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['regions']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ondemand.pages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['regions']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ondemand.pages>['regions']['put']>[0]
      options?: Parameters<ReturnType<typeof client.ondemand.pages>['regions']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOndemandPagesOndemandIdRegionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ondemand.pages(params).regions.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOndemandPagesOndemandIdRegions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['regions']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ondemand.pages>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['regions']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.ondemand.pages>['regions']['put']>[0]
            options?: Parameters<ReturnType<typeof client.ondemand.pages>['regions']['put']>[1]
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
    const mutationDefaults = getPutOndemandPagesOndemandIdRegionsMutationOptions<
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

export function getDeleteOndemandPagesOndemandIdRegionsMutationKey() {
  return ['ondemand', '/ondemand/pages/{ondemand_id}/regions', 'DELETE'] as const
}

export function getDeleteOndemandPagesOndemandIdRegionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['regions']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ondemand.pages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['regions']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ondemand.pages>['regions']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.ondemand.pages>['regions']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOndemandPagesOndemandIdRegionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ondemand.pages(params).regions.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOndemandPagesOndemandIdRegions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['regions']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ondemand.pages>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['regions']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.ondemand.pages>['regions']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.ondemand.pages>['regions']['delete']>[1]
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
    const mutationDefaults = getDeleteOndemandPagesOndemandIdRegionsMutationOptions<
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

export function getOndemandPagesOndemandIdRegionsCountryQueryKey(
  params: Parameters<typeof client.ondemand.pages>[0],
  params2: Parameters<ReturnType<typeof client.ondemand.pages>['regions']>[0],
) {
  return ['ondemand', '/ondemand/pages/{ondemand_id}/regions/{country}', params, params2] as const
}

export function getOndemandPagesOndemandIdRegionsCountryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['regions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['regions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ondemand.pages>[0],
  params2: Parameters<ReturnType<typeof client.ondemand.pages>['regions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.ondemand.pages>['regions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['regions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOndemandPagesOndemandIdRegionsCountryQueryKey>
  >({
    queryKey: getOndemandPagesOndemandIdRegionsCountryQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ondemand
        .pages(params)
        .regions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOndemandPagesOndemandIdRegionsCountry<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['regions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['regions']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ondemand.pages>[0],
  params2: () => Parameters<ReturnType<typeof client.ondemand.pages>['regions']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['regions']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOndemandPagesOndemandIdRegionsCountryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ondemand.pages>['regions']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOndemandPagesOndemandIdRegionsCountryQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutOndemandPagesOndemandIdRegionsCountryMutationKey() {
  return ['ondemand', '/ondemand/pages/{ondemand_id}/regions/{country}', 'PUT'] as const
}

export function getPutOndemandPagesOndemandIdRegionsCountryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['regions']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ondemand.pages>[0],
  params2: Parameters<ReturnType<typeof client.ondemand.pages>['regions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['regions']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.ondemand.pages>['regions']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.ondemand.pages>['regions']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOndemandPagesOndemandIdRegionsCountryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ondemand
        .pages(params)
        .regions(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOndemandPagesOndemandIdRegionsCountry<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['regions']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ondemand.pages>[0],
  params2: () => Parameters<ReturnType<typeof client.ondemand.pages>['regions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['regions']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.ondemand.pages>['regions']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.ondemand.pages>['regions']>['put']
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
    const mutationDefaults = getPutOndemandPagesOndemandIdRegionsCountryMutationOptions<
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

export function getDeleteOndemandPagesOndemandIdRegionsCountryMutationKey() {
  return ['ondemand', '/ondemand/pages/{ondemand_id}/regions/{country}', 'DELETE'] as const
}

export function getDeleteOndemandPagesOndemandIdRegionsCountryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['regions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ondemand.pages>[0],
  params2: Parameters<ReturnType<typeof client.ondemand.pages>['regions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['regions']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.ondemand.pages>['regions']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.ondemand.pages>['regions']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOndemandPagesOndemandIdRegionsCountryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ondemand
        .pages(params)
        .regions(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOndemandPagesOndemandIdRegionsCountry<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['regions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ondemand.pages>[0],
  params2: () => Parameters<ReturnType<typeof client.ondemand.pages>['regions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['regions']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.ondemand.pages>['regions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.ondemand.pages>['regions']>['delete']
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
    const mutationDefaults = getDeleteOndemandPagesOndemandIdRegionsCountryMutationOptions<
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

export function getOndemandPagesOndemandIdSeasonsQueryKey(
  params: Parameters<typeof client.ondemand.pages>[0],
  options?: Parameters<ReturnType<typeof client.ondemand.pages>['seasons']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ondemand', '/ondemand/pages/{ondemand_id}/seasons', params, keyArgs] as const
}

export function getOndemandPagesOndemandIdSeasonsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['seasons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['seasons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ondemand.pages>[0],
  options?: Parameters<ReturnType<typeof client.ondemand.pages>['seasons']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['seasons']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOndemandPagesOndemandIdSeasonsQueryKey>
  >({
    queryKey: getOndemandPagesOndemandIdSeasonsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ondemand
        .pages(params)
        .seasons.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOndemandPagesOndemandIdSeasons<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['seasons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['seasons']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ondemand.pages>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['seasons']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOndemandPagesOndemandIdSeasonsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ondemand.pages>['seasons']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOndemandPagesOndemandIdSeasonsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOndemandPagesOndemandIdSeasonsSeasonIdQueryKey(
  params: Parameters<typeof client.ondemand.pages>[0],
  params2: Parameters<ReturnType<typeof client.ondemand.pages>['seasons']>[0],
) {
  return ['ondemand', '/ondemand/pages/{ondemand_id}/seasons/{season_id}', params, params2] as const
}

export function getOndemandPagesOndemandIdSeasonsSeasonIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['seasons']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['seasons']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ondemand.pages>[0],
  params2: Parameters<ReturnType<typeof client.ondemand.pages>['seasons']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.ondemand.pages>['seasons']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['seasons']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOndemandPagesOndemandIdSeasonsSeasonIdQueryKey>
  >({
    queryKey: getOndemandPagesOndemandIdSeasonsSeasonIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ondemand
        .pages(params)
        .seasons(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOndemandPagesOndemandIdSeasonsSeasonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['seasons']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['seasons']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ondemand.pages>[0],
  params2: () => Parameters<ReturnType<typeof client.ondemand.pages>['seasons']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['seasons']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOndemandPagesOndemandIdSeasonsSeasonIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ondemand.pages>['seasons']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOndemandPagesOndemandIdSeasonsSeasonIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOndemandPagesOndemandIdSeasonsSeasonIdVideosQueryKey(
  params: Parameters<typeof client.ondemand.pages>[0],
  params2: Parameters<ReturnType<typeof client.ondemand.pages>['seasons']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ondemand.pages>['seasons']>['videos']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ondemand',
    '/ondemand/pages/{ondemand_id}/seasons/{season_id}/videos',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getOndemandPagesOndemandIdSeasonsSeasonIdVideosQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['seasons']>['videos']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['seasons']>['videos']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ondemand.pages>[0],
  params2: Parameters<ReturnType<typeof client.ondemand.pages>['seasons']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ondemand.pages>['seasons']>['videos']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['seasons']>['videos']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOndemandPagesOndemandIdSeasonsSeasonIdVideosQueryKey>
  >({
    queryKey: getOndemandPagesOndemandIdSeasonsSeasonIdVideosQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ondemand
        .pages(params)
        .seasons(params2)
        .videos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOndemandPagesOndemandIdSeasonsSeasonIdVideos<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['seasons']>['videos']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['seasons']>['videos']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ondemand.pages>[0],
  params2: () => Parameters<ReturnType<typeof client.ondemand.pages>['seasons']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.ondemand.pages>['seasons']>['videos']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOndemandPagesOndemandIdSeasonsSeasonIdVideosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ondemand.pages>['seasons']>['videos']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOndemandPagesOndemandIdSeasonsSeasonIdVideosQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOndemandPagesOndemandIdVideosQueryKey(
  params: Parameters<typeof client.ondemand.pages>[0],
  options?: Parameters<ReturnType<typeof client.ondemand.pages>['videos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ondemand', '/ondemand/pages/{ondemand_id}/videos', params, keyArgs] as const
}

export function getOndemandPagesOndemandIdVideosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['videos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ondemand.pages>[0],
  options?: Parameters<ReturnType<typeof client.ondemand.pages>['videos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['videos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOndemandPagesOndemandIdVideosQueryKey>
  >({
    queryKey: getOndemandPagesOndemandIdVideosQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ondemand
        .pages(params)
        .videos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOndemandPagesOndemandIdVideos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['videos']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ondemand.pages>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ondemand.pages>['videos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOndemandPagesOndemandIdVideosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ondemand.pages>['videos']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOndemandPagesOndemandIdVideosQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOndemandPagesOndemandIdVideosVideoIdQueryKey(
  params: Parameters<typeof client.ondemand.pages>[0],
  params2: Parameters<ReturnType<typeof client.ondemand.pages>['videos']>[0],
) {
  return ['ondemand', '/ondemand/pages/{ondemand_id}/videos/{video_id}', params, params2] as const
}

export function getOndemandPagesOndemandIdVideosVideoIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['videos']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['videos']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ondemand.pages>[0],
  params2: Parameters<ReturnType<typeof client.ondemand.pages>['videos']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.ondemand.pages>['videos']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['videos']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOndemandPagesOndemandIdVideosVideoIdQueryKey>
  >({
    queryKey: getOndemandPagesOndemandIdVideosVideoIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ondemand
        .pages(params)
        .videos(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOndemandPagesOndemandIdVideosVideoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['videos']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['videos']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ondemand.pages>[0],
  params2: () => Parameters<ReturnType<typeof client.ondemand.pages>['videos']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['videos']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOndemandPagesOndemandIdVideosVideoIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ondemand.pages>['videos']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOndemandPagesOndemandIdVideosVideoIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutOndemandPagesOndemandIdVideosVideoIdMutationKey() {
  return ['ondemand', '/ondemand/pages/{ondemand_id}/videos/{video_id}', 'PUT'] as const
}

export function getPutOndemandPagesOndemandIdVideosVideoIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['videos']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ondemand.pages>[0],
  params2: Parameters<ReturnType<typeof client.ondemand.pages>['videos']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['videos']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.ondemand.pages>['videos']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.ondemand.pages>['videos']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOndemandPagesOndemandIdVideosVideoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ondemand.pages(params).videos(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOndemandPagesOndemandIdVideosVideoId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['videos']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ondemand.pages>[0],
  params2: () => Parameters<ReturnType<typeof client.ondemand.pages>['videos']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['videos']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.ondemand.pages>['videos']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.ondemand.pages>['videos']>['put']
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
    const mutationDefaults = getPutOndemandPagesOndemandIdVideosVideoIdMutationOptions<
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

export function getDeleteOndemandPagesOndemandIdVideosVideoIdMutationKey() {
  return ['ondemand', '/ondemand/pages/{ondemand_id}/videos/{video_id}', 'DELETE'] as const
}

export function getDeleteOndemandPagesOndemandIdVideosVideoIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['videos']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ondemand.pages>[0],
  params2: Parameters<ReturnType<typeof client.ondemand.pages>['videos']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['videos']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.ondemand.pages>['videos']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.ondemand.pages>['videos']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOndemandPagesOndemandIdVideosVideoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ondemand
        .pages(params)
        .videos(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOndemandPagesOndemandIdVideosVideoId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['videos']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ondemand.pages>[0],
  params2: () => Parameters<ReturnType<typeof client.ondemand.pages>['videos']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ondemand.pages>['videos']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.ondemand.pages>['videos']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.ondemand.pages>['videos']>['delete']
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
    const mutationDefaults = getDeleteOndemandPagesOndemandIdVideosVideoIdMutationOptions<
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

export function getOndemandRegionsQueryKey() {
  return ['ondemand', '/ondemand/regions'] as const
}

export function getOndemandRegionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ondemand.regions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ondemand.regions.get>>['error'], null>,
>(options?: Parameters<typeof client.ondemand.regions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ondemand.regions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOndemandRegionsQueryKey>
  >({
    queryKey: getOndemandRegionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ondemand.regions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOndemandRegions<
  TData = Extract<Awaited<ReturnType<typeof client.ondemand.regions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ondemand.regions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ondemand.regions.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getOndemandRegionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ondemand.regions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOndemandRegionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOndemandRegionsCountryQueryKey(
  params: Parameters<typeof client.ondemand.regions>[0],
) {
  return ['ondemand', '/ondemand/regions/{country}', params] as const
}

export function getOndemandRegionsCountryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.regions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.regions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ondemand.regions>[0],
  options?: Parameters<ReturnType<typeof client.ondemand.regions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ondemand.regions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOndemandRegionsCountryQueryKey>
  >({
    queryKey: getOndemandRegionsCountryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ondemand
        .regions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOndemandRegionsCountry<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.regions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ondemand.regions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ondemand.regions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ondemand.regions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOndemandRegionsCountryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ondemand.regions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOndemandRegionsCountryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getTagsWordQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{word}', params] as const
}

export function getTagsWordQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsWordQueryKey>
  >({
    queryKey: getTagsWordQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTagsWord<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTagsWordQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTagsWordQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getTagsWordVideosQueryKey(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['videos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/{word}/videos', params, keyArgs] as const
}

export function getTagsWordVideosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['videos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['videos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tags>['videos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagsWordVideosQueryKey>
  >({
    queryKey: getTagsWordVideosQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .videos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTagsWordVideos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['videos']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['videos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTagsWordVideosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['videos']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTagsWordVideosQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteTokensMutationKey() {
  return ['tokens', '/tokens', 'DELETE'] as const
}

export function getDeleteTokensMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tokens.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tokens.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.tokens.delete>[0]
      options?: Parameters<typeof client.tokens.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tokens.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.tokens.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tokens.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.tokens.delete>[0]
            options?: Parameters<typeof client.tokens.delete>[1]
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
    const mutationDefaults = getDeleteTokensMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTutorialQueryKey() {
  return ['tutorial', '/tutorial'] as const
}

export function getTutorialQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tutorial.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tutorial.get>>['error'], null>,
>(options?: Parameters<typeof client.tutorial.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tutorial.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTutorialQueryKey>
  >({
    queryKey: getTutorialQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tutorial.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTutorial<
  TData = Extract<Awaited<ReturnType<typeof client.tutorial.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tutorial.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.tutorial.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTutorialQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tutorial.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTutorialQueryOptions<TData, TError>(clientOptions), ...query }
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

export function getUsersUserIdQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{user_id}', params] as const
}

export function getUsersUserIdQueryOptions<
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
    ReturnType<typeof getUsersUserIdQueryKey>
  >({
    queryKey: getUsersUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserId<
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
          ReturnType<typeof getUsersUserIdQueryKey>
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
    return { ...getUsersUserIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPatchUsersUserIdMutationKey() {
  return ['users', '/users/{user_id}', 'PATCH'] as const
}

export function getPatchUsersUserIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.users>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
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
    const mutationDefaults = getPatchUsersUserIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsersUserIdAlbumsQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['albums']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_id}/albums', params, keyArgs] as const
}

export function getUsersUserIdAlbumsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['albums']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['albums']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['albums']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['albums']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdAlbumsQueryKey>
  >({
    queryKey: getUsersUserIdAlbumsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .albums.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdAlbums<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['albums']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['albums']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['albums']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdAlbumsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['albums']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersUserIdAlbumsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostUsersUserIdAlbumsMutationKey() {
  return ['users', '/users/{user_id}/albums', 'POST'] as const
}

export function getPostUsersUserIdAlbumsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['albums']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['albums']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['albums']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['albums']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdAlbumsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).albums.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersUserIdAlbums<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['albums']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['albums']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.users>['albums']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['albums']['post']>[1]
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
    const mutationDefaults = getPostUsersUserIdAlbumsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsersUserIdAlbumsAlbumIdQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['albums']>[0],
) {
  return ['users', '/users/{user_id}/albums/{album_id}', params, params2] as const
}

export function getUsersUserIdAlbumsAlbumIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['albums']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['albums']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdAlbumsAlbumIdQueryKey>
  >({
    queryKey: getUsersUserIdAlbumsAlbumIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .albums(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdAlbumsAlbumId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['albums']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdAlbumsAlbumIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['albums']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdAlbumsAlbumIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteUsersUserIdAlbumsAlbumIdMutationKey() {
  return ['users', '/users/{user_id}/albums/{album_id}', 'DELETE'] as const
}

export function getDeleteUsersUserIdAlbumsAlbumIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['albums']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.users>['albums']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>['albums']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdAlbumsAlbumIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).albums(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUsersUserIdAlbumsAlbumId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['albums']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.users>['albums']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.users>['albums']>['delete']>[1]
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
    const mutationDefaults = getDeleteUsersUserIdAlbumsAlbumIdMutationOptions<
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

export function getPatchUsersUserIdAlbumsAlbumIdMutationKey() {
  return ['users', '/users/{user_id}/albums/{album_id}', 'PATCH'] as const
}

export function getPatchUsersUserIdAlbumsAlbumIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['albums']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.users>['albums']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>['albums']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersUserIdAlbumsAlbumIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).albums(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchUsersUserIdAlbumsAlbumId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['albums']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.users>['albums']>['patch']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.users>['albums']>['patch']>[1]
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
    const mutationDefaults = getPatchUsersUserIdAlbumsAlbumIdMutationOptions<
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

export function getUsersUserIdAlbumsAlbumIdCustomThumbnailsQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['albums']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'users',
    '/users/{user_id}/albums/{album_id}/custom_thumbnails',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getUsersUserIdAlbumsAlbumIdCustomThumbnailsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['albums']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdAlbumsAlbumIdCustomThumbnailsQueryKey>
  >({
    queryKey: getUsersUserIdAlbumsAlbumIdCustomThumbnailsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .albums(params2)
        .custom_thumbnails.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdAlbumsAlbumIdCustomThumbnails<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['albums']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdAlbumsAlbumIdCustomThumbnailsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdAlbumsAlbumIdCustomThumbnailsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostUsersUserIdAlbumsAlbumIdCustomThumbnailsMutationKey() {
  return ['users', '/users/{user_id}/albums/{album_id}/custom_thumbnails', 'POST'] as const
}

export function getPostUsersUserIdAlbumsAlbumIdCustomThumbnailsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['albums']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdAlbumsAlbumIdCustomThumbnailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .albums(params2)
        .custom_thumbnails.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersUserIdAlbumsAlbumIdCustomThumbnails<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['albums']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']['post']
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
    const mutationDefaults = getPostUsersUserIdAlbumsAlbumIdCustomThumbnailsMutationOptions<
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

export function getUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailIdQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['albums']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']
  >[0],
) {
  return [
    'users',
    '/users/{user_id}/albums/{album_id}/custom_thumbnails/{thumbnail_id}',
    params,
    params2,
    params3,
  ] as const
}

export function getUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['albums']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailIdQueryKey>
  >({
    queryKey: getUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .albums(params2)
        .custom_thumbnails(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['albums']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailIdQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailIdMutationKey() {
  return [
    'users',
    '/users/{user_id}/albums/{album_id}/custom_thumbnails/{thumbnail_id}',
    'DELETE',
  ] as const
}

export function getDeleteUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['albums']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .albums(params2)
        .custom_thumbnails(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['albums']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']
              >['delete']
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
    const mutationDefaults =
      getDeleteUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailIdMutationKey() {
  return [
    'users',
    '/users/{user_id}/albums/{album_id}/custom_thumbnails/{thumbnail_id}',
    'PATCH',
  ] as const
}

export function getPatchUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['albums']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .albums(params2)
        .custom_thumbnails(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['albums']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['albums']>['custom_thumbnails']
              >['patch']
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
    const mutationDefaults =
      getPatchUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsersUserIdAlbumsAlbumIdLogosQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['albums']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['albums']>['logos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_id}/albums/{album_id}/logos', params, params2, keyArgs] as const
}

export function getUsersUserIdAlbumsAlbumIdLogosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['logos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['logos']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['albums']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['albums']>['logos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['logos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdAlbumsAlbumIdLogosQueryKey>
  >({
    queryKey: getUsersUserIdAlbumsAlbumIdLogosQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .albums(params2)
        .logos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdAlbumsAlbumIdLogos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['logos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['logos']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['albums']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['logos']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdAlbumsAlbumIdLogosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['albums']>['logos']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdAlbumsAlbumIdLogosQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostUsersUserIdAlbumsAlbumIdLogosMutationKey() {
  return ['users', '/users/{user_id}/albums/{album_id}/logos', 'POST'] as const
}

export function getPostUsersUserIdAlbumsAlbumIdLogosMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['logos']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['albums']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['logos']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.users>['albums']>['logos']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.users>['albums']>['logos']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdAlbumsAlbumIdLogosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).albums(params2).logos.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersUserIdAlbumsAlbumIdLogos<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['logos']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['albums']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['logos']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.users>['albums']>['logos']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users>['albums']>['logos']['post']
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
    const mutationDefaults = getPostUsersUserIdAlbumsAlbumIdLogosMutationOptions<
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

export function getUsersUserIdAlbumsAlbumIdLogosLogoIdQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['albums']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['albums']>['logos']>[0],
) {
  return [
    'users',
    '/users/{user_id}/albums/{album_id}/logos/{logo_id}',
    params,
    params2,
    params3,
  ] as const
}

export function getUsersUserIdAlbumsAlbumIdLogosLogoIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['logos']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['logos']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['albums']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['albums']>['logos']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['logos']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['logos']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdAlbumsAlbumIdLogosLogoIdQueryKey>
  >({
    queryKey: getUsersUserIdAlbumsAlbumIdLogosLogoIdQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .albums(params2)
        .logos(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdAlbumsAlbumIdLogosLogoId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['logos']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['logos']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['albums']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.users>['albums']>['logos']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['logos']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdAlbumsAlbumIdLogosLogoIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['logos']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdAlbumsAlbumIdLogosLogoIdQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteUsersUserIdAlbumsAlbumIdLogosLogoIdMutationKey() {
  return ['users', '/users/{user_id}/albums/{album_id}/logos/{logo_id}', 'DELETE'] as const
}

export function getDeleteUsersUserIdAlbumsAlbumIdLogosLogoIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['logos']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['albums']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['albums']>['logos']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['logos']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['logos']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['logos']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdAlbumsAlbumIdLogosLogoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .albums(params2)
        .logos(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUsersUserIdAlbumsAlbumIdLogosLogoId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['logos']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['albums']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.users>['albums']>['logos']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['logos']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['logos']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['logos']>['delete']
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
    const mutationDefaults = getDeleteUsersUserIdAlbumsAlbumIdLogosLogoIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchUsersUserIdAlbumsAlbumIdLogosLogoIdMutationKey() {
  return ['users', '/users/{user_id}/albums/{album_id}/logos/{logo_id}', 'PATCH'] as const
}

export function getPatchUsersUserIdAlbumsAlbumIdLogosLogoIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['logos']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['albums']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['albums']>['logos']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['logos']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['logos']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['logos']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersUserIdAlbumsAlbumIdLogosLogoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .albums(params2)
        .logos(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchUsersUserIdAlbumsAlbumIdLogosLogoId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['logos']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['albums']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.users>['albums']>['logos']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['logos']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['logos']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['logos']>['patch']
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
    const mutationDefaults = getPatchUsersUserIdAlbumsAlbumIdLogosLogoIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsersUserIdAlbumsAlbumIdVideosQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['albums']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['albums']>['videos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_id}/albums/{album_id}/videos', params, params2, keyArgs] as const
}

export function getUsersUserIdAlbumsAlbumIdVideosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['videos']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['albums']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['albums']>['videos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['videos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdAlbumsAlbumIdVideosQueryKey>
  >({
    queryKey: getUsersUserIdAlbumsAlbumIdVideosQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .albums(params2)
        .videos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdAlbumsAlbumIdVideos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['videos']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['albums']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['videos']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdAlbumsAlbumIdVideosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['albums']>['videos']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdAlbumsAlbumIdVideosQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutUsersUserIdAlbumsAlbumIdVideosMutationKey() {
  return ['users', '/users/{user_id}/albums/{album_id}/videos', 'PUT'] as const
}

export function getPutUsersUserIdAlbumsAlbumIdVideosMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['videos']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['albums']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['videos']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.users>['albums']>['videos']['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.users>['albums']>['videos']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersUserIdAlbumsAlbumIdVideosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).albums(params2).videos.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutUsersUserIdAlbumsAlbumIdVideos<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['videos']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['albums']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['videos']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.users>['albums']>['videos']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users>['albums']>['videos']['put']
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
    const mutationDefaults = getPutUsersUserIdAlbumsAlbumIdVideosMutationOptions<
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

export function getUsersUserIdAlbumsAlbumIdVideosVideoIdQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['albums']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['albums']>['videos']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['videos']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'users',
    '/users/{user_id}/albums/{album_id}/videos/{video_id}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getUsersUserIdAlbumsAlbumIdVideosVideoIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['videos']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['videos']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['albums']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['albums']>['videos']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['videos']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['videos']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdAlbumsAlbumIdVideosVideoIdQueryKey>
  >({
    queryKey: getUsersUserIdAlbumsAlbumIdVideosVideoIdQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .albums(params2)
        .videos(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdAlbumsAlbumIdVideosVideoId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['videos']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['videos']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['albums']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.users>['albums']>['videos']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['videos']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdAlbumsAlbumIdVideosVideoIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['videos']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdAlbumsAlbumIdVideosVideoIdQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutUsersUserIdAlbumsAlbumIdVideosVideoIdMutationKey() {
  return ['users', '/users/{user_id}/albums/{album_id}/videos/{video_id}', 'PUT'] as const
}

export function getPutUsersUserIdAlbumsAlbumIdVideosVideoIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['videos']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['albums']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['albums']>['videos']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['videos']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['videos']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['videos']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersUserIdAlbumsAlbumIdVideosVideoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .albums(params2)
        .videos(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutUsersUserIdAlbumsAlbumIdVideosVideoId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['videos']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['albums']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.users>['albums']>['videos']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['videos']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['videos']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['videos']>['put']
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
    const mutationDefaults = getPutUsersUserIdAlbumsAlbumIdVideosVideoIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteUsersUserIdAlbumsAlbumIdVideosVideoIdMutationKey() {
  return ['users', '/users/{user_id}/albums/{album_id}/videos/{video_id}', 'DELETE'] as const
}

export function getDeleteUsersUserIdAlbumsAlbumIdVideosVideoIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['videos']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['albums']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['albums']>['videos']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['videos']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['videos']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['videos']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdAlbumsAlbumIdVideosVideoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .albums(params2)
        .videos(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUsersUserIdAlbumsAlbumIdVideosVideoId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['videos']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['albums']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.users>['albums']>['videos']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.users>['albums']>['videos']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['videos']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.users>['albums']>['videos']>['delete']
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
    const mutationDefaults = getDeleteUsersUserIdAlbumsAlbumIdVideosVideoIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsersUserIdAlbumsAlbumIdVideosVideoIdSetAlbumThumbnailMutationKey() {
  return [
    'users',
    '/users/{user_id}/albums/{album_id}/videos/{video_id}/set_album_thumbnail',
    'POST',
  ] as const
}

export function getPostUsersUserIdAlbumsAlbumIdVideosVideoIdSetAlbumThumbnailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['albums']>['videos']
        >['set_album_thumbnail']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['albums']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['albums']>['videos']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['albums']>['videos']
          >['set_album_thumbnail']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['albums']>['videos']
        >['set_album_thumbnail']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['albums']>['videos']
        >['set_album_thumbnail']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdAlbumsAlbumIdVideosVideoIdSetAlbumThumbnailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .albums(params2)
        .videos(params3)
        .set_album_thumbnail.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersUserIdAlbumsAlbumIdVideosVideoIdSetAlbumThumbnail<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['albums']>['videos']
        >['set_album_thumbnail']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['albums']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.users>['albums']>['videos']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.users>['albums']>['videos']
                >['set_album_thumbnail']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['albums']>['videos']
              >['set_album_thumbnail']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['albums']>['videos']
              >['set_album_thumbnail']['post']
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
    const mutationDefaults =
      getPostUsersUserIdAlbumsAlbumIdVideosVideoIdSetAlbumThumbnailMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsersUserIdAppearancesQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['appearances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_id}/appearances', params, keyArgs] as const
}

export function getUsersUserIdAppearancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['appearances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['appearances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['appearances']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['appearances']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdAppearancesQueryKey>
  >({
    queryKey: getUsersUserIdAppearancesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .appearances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdAppearances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['appearances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['appearances']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['appearances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdAppearancesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['appearances']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdAppearancesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUsersUserIdCategoriesQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['categories']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_id}/categories', params, keyArgs] as const
}

export function getUsersUserIdCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['categories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['categories']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['categories']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdCategoriesQueryKey>
  >({
    queryKey: getUsersUserIdCategoriesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .categories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdCategories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['categories']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['categories']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdCategoriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['categories']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdCategoriesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUsersUserIdCategoriesCategoryQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['categories']>[0],
) {
  return ['users', '/users/{user_id}/categories/{category}', params, params2] as const
}

export function getUsersUserIdCategoriesCategoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['categories']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['categories']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['categories']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['categories']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['categories']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdCategoriesCategoryQueryKey>
  >({
    queryKey: getUsersUserIdCategoriesCategoryQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .categories(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdCategoriesCategory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['categories']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['categories']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['categories']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['categories']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdCategoriesCategoryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['categories']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdCategoriesCategoryQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutUsersUserIdCategoriesCategoryMutationKey() {
  return ['users', '/users/{user_id}/categories/{category}', 'PUT'] as const
}

export function getPutUsersUserIdCategoriesCategoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['categories']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['categories']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['categories']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.users>['categories']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>['categories']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersUserIdCategoriesCategoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).categories(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutUsersUserIdCategoriesCategory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['categories']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['categories']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['categories']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.users>['categories']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users>['categories']>['put']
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
    const mutationDefaults = getPutUsersUserIdCategoriesCategoryMutationOptions<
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

export function getDeleteUsersUserIdCategoriesCategoryMutationKey() {
  return ['users', '/users/{user_id}/categories/{category}', 'DELETE'] as const
}

export function getDeleteUsersUserIdCategoriesCategoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['categories']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['categories']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['categories']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.users>['categories']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>['categories']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdCategoriesCategoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).categories(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUsersUserIdCategoriesCategory<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['categories']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['categories']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.users>['categories']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.users>['categories']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users>['categories']>['delete']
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
    const mutationDefaults = getDeleteUsersUserIdCategoriesCategoryMutationOptions<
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

export function getUsersUserIdChannelsQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['channels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_id}/channels', params, keyArgs] as const
}

export function getUsersUserIdChannelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['channels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['channels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['channels']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['channels']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdChannelsQueryKey>
  >({
    queryKey: getUsersUserIdChannelsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .channels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdChannels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['channels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['channels']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['channels']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdChannelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['channels']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdChannelsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUsersUserIdChannelsChannelIdQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['channels']>[0],
) {
  return ['users', '/users/{user_id}/channels/{channel_id}', params, params2] as const
}

export function getUsersUserIdChannelsChannelIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['channels']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['channels']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['channels']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['channels']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['channels']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdChannelsChannelIdQueryKey>
  >({
    queryKey: getUsersUserIdChannelsChannelIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .channels(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdChannelsChannelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['channels']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['channels']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['channels']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['channels']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdChannelsChannelIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['channels']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdChannelsChannelIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutUsersUserIdChannelsChannelIdMutationKey() {
  return ['users', '/users/{user_id}/channels/{channel_id}', 'PUT'] as const
}

export function getPutUsersUserIdChannelsChannelIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['channels']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['channels']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['channels']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.users>['channels']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>['channels']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersUserIdChannelsChannelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).channels(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutUsersUserIdChannelsChannelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['channels']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['channels']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['channels']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.users>['channels']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.users>['channels']>['put']>[1]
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
    const mutationDefaults = getPutUsersUserIdChannelsChannelIdMutationOptions<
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

export function getDeleteUsersUserIdChannelsChannelIdMutationKey() {
  return ['users', '/users/{user_id}/channels/{channel_id}', 'DELETE'] as const
}

export function getDeleteUsersUserIdChannelsChannelIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['channels']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['channels']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['channels']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.users>['channels']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>['channels']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdChannelsChannelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).channels(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUsersUserIdChannelsChannelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['channels']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['channels']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['channels']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.users>['channels']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users>['channels']>['delete']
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
    const mutationDefaults = getDeleteUsersUserIdChannelsChannelIdMutationOptions<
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

export function getUsersUserIdCustomlogosQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{user_id}/customlogos', params] as const
}

export function getUsersUserIdCustomlogosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['customlogos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['customlogos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['customlogos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['customlogos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdCustomlogosQueryKey>
  >({
    queryKey: getUsersUserIdCustomlogosQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .customlogos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdCustomlogos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['customlogos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['customlogos']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['customlogos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdCustomlogosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['customlogos']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdCustomlogosQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostUsersUserIdCustomlogosMutationKey() {
  return ['users', '/users/{user_id}/customlogos', 'POST'] as const
}

export function getPostUsersUserIdCustomlogosMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['customlogos']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['customlogos']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['customlogos']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['customlogos']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdCustomlogosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).customlogos.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersUserIdCustomlogos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['customlogos']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['customlogos']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.users>['customlogos']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['customlogos']['post']>[1]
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
    const mutationDefaults = getPostUsersUserIdCustomlogosMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsersUserIdCustomlogosLogoIdQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['customlogos']>[0],
) {
  return ['users', '/users/{user_id}/customlogos/{logo_id}', params, params2] as const
}

export function getUsersUserIdCustomlogosLogoIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['customlogos']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['customlogos']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['customlogos']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['customlogos']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['customlogos']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdCustomlogosLogoIdQueryKey>
  >({
    queryKey: getUsersUserIdCustomlogosLogoIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .customlogos(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdCustomlogosLogoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['customlogos']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['customlogos']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['customlogos']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['customlogos']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdCustomlogosLogoIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['customlogos']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdCustomlogosLogoIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getUsersUserIdFeedQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['feed']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_id}/feed', params, keyArgs] as const
}

export function getUsersUserIdFeedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['feed']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['feed']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['feed']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['feed']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdFeedQueryKey>
  >({
    queryKey: getUsersUserIdFeedQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .feed.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdFeed<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['feed']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['feed']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['feed']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdFeedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['feed']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersUserIdFeedQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getUsersUserIdFollowersQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['followers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_id}/followers', params, keyArgs] as const
}

export function getUsersUserIdFollowersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['followers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['followers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['followers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['followers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdFollowersQueryKey>
  >({
    queryKey: getUsersUserIdFollowersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .followers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdFollowers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['followers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['followers']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['followers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdFollowersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['followers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdFollowersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUsersUserIdFollowingQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['following']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_id}/following', params, keyArgs] as const
}

export function getUsersUserIdFollowingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['following']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['following']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['following']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['following']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdFollowingQueryKey>
  >({
    queryKey: getUsersUserIdFollowingQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .following.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdFollowing<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['following']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['following']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['following']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdFollowingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['following']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdFollowingQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostUsersUserIdFollowingMutationKey() {
  return ['users', '/users/{user_id}/following', 'POST'] as const
}

export function getPostUsersUserIdFollowingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['following']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['following']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['following']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['following']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdFollowingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).following.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersUserIdFollowing<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['following']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['following']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.users>['following']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['following']['post']>[1]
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
    const mutationDefaults = getPostUsersUserIdFollowingMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsersUserIdFollowingFollowUserIdQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['following']>[0],
) {
  return ['users', '/users/{user_id}/following/{follow_user_id}', params, params2] as const
}

export function getUsersUserIdFollowingFollowUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['following']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['following']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['following']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['following']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['following']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdFollowingFollowUserIdQueryKey>
  >({
    queryKey: getUsersUserIdFollowingFollowUserIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .following(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdFollowingFollowUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['following']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['following']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['following']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['following']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdFollowingFollowUserIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['following']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdFollowingFollowUserIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutUsersUserIdFollowingFollowUserIdMutationKey() {
  return ['users', '/users/{user_id}/following/{follow_user_id}', 'PUT'] as const
}

export function getPutUsersUserIdFollowingFollowUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['following']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['following']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['following']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.users>['following']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>['following']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersUserIdFollowingFollowUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).following(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutUsersUserIdFollowingFollowUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['following']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['following']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['following']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.users>['following']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.users>['following']>['put']>[1]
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
    const mutationDefaults = getPutUsersUserIdFollowingFollowUserIdMutationOptions<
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

export function getDeleteUsersUserIdFollowingFollowUserIdMutationKey() {
  return ['users', '/users/{user_id}/following/{follow_user_id}', 'DELETE'] as const
}

export function getDeleteUsersUserIdFollowingFollowUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['following']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['following']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['following']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.users>['following']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>['following']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdFollowingFollowUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).following(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUsersUserIdFollowingFollowUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['following']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['following']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['following']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.users>['following']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users>['following']>['delete']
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
    const mutationDefaults = getDeleteUsersUserIdFollowingFollowUserIdMutationOptions<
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

export function getUsersUserIdGroupsQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_id}/groups', params, keyArgs] as const
}

export function getUsersUserIdGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['groups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdGroupsQueryKey>
  >({
    queryKey: getUsersUserIdGroupsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['groups']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['groups']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersUserIdGroupsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getUsersUserIdGroupsGroupIdQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['groups']>[0],
) {
  return ['users', '/users/{user_id}/groups/{group_id}', params, params2] as const
}

export function getUsersUserIdGroupsGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['groups']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['groups']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['groups']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdGroupsGroupIdQueryKey>
  >({
    queryKey: getUsersUserIdGroupsGroupIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .groups(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdGroupsGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['groups']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['groups']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['groups']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdGroupsGroupIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['groups']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdGroupsGroupIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutUsersUserIdGroupsGroupIdMutationKey() {
  return ['users', '/users/{user_id}/groups/{group_id}', 'PUT'] as const
}

export function getPutUsersUserIdGroupsGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['groups']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['groups']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['groups']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.users>['groups']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>['groups']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersUserIdGroupsGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).groups(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutUsersUserIdGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['groups']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['groups']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['groups']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.users>['groups']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.users>['groups']>['put']>[1]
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
    const mutationDefaults = getPutUsersUserIdGroupsGroupIdMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteUsersUserIdGroupsGroupIdMutationKey() {
  return ['users', '/users/{user_id}/groups/{group_id}', 'DELETE'] as const
}

export function getDeleteUsersUserIdGroupsGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['groups']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['groups']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['groups']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.users>['groups']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>['groups']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdGroupsGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).groups(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUsersUserIdGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['groups']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['groups']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['groups']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.users>['groups']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.users>['groups']>['delete']>[1]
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
    const mutationDefaults = getDeleteUsersUserIdGroupsGroupIdMutationOptions<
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

export function getUsersUserIdLikesQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['likes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_id}/likes', params, keyArgs] as const
}

export function getUsersUserIdLikesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['likes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['likes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['likes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['likes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdLikesQueryKey>
  >({
    queryKey: getUsersUserIdLikesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .likes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdLikes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['likes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['likes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['likes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdLikesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['likes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersUserIdLikesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getUsersUserIdLikesVideoIdQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['likes']>[0],
) {
  return ['users', '/users/{user_id}/likes/{video_id}', params, params2] as const
}

export function getUsersUserIdLikesVideoIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['likes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['likes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['likes']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['likes']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['likes']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdLikesVideoIdQueryKey>
  >({
    queryKey: getUsersUserIdLikesVideoIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .likes(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdLikesVideoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['likes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['likes']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['likes']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['likes']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdLikesVideoIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['likes']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdLikesVideoIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutUsersUserIdLikesVideoIdMutationKey() {
  return ['users', '/users/{user_id}/likes/{video_id}', 'PUT'] as const
}

export function getPutUsersUserIdLikesVideoIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['likes']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['likes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['likes']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.users>['likes']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>['likes']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersUserIdLikesVideoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).likes(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutUsersUserIdLikesVideoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['likes']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['likes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['likes']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.users>['likes']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.users>['likes']>['put']>[1]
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
    const mutationDefaults = getPutUsersUserIdLikesVideoIdMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteUsersUserIdLikesVideoIdMutationKey() {
  return ['users', '/users/{user_id}/likes/{video_id}', 'DELETE'] as const
}

export function getDeleteUsersUserIdLikesVideoIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['likes']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['likes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['likes']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.users>['likes']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>['likes']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdLikesVideoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).likes(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUsersUserIdLikesVideoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['likes']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['likes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['likes']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.users>['likes']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.users>['likes']>['delete']>[1]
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
    const mutationDefaults = getDeleteUsersUserIdLikesVideoIdMutationOptions<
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

export function getUsersUserIdOndemandPagesQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['ondemand']['pages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_id}/ondemand/pages', params, keyArgs] as const
}

export function getUsersUserIdOndemandPagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['ondemand']['pages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['ondemand']['pages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['ondemand']['pages']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['ondemand']['pages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdOndemandPagesQueryKey>
  >({
    queryKey: getUsersUserIdOndemandPagesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .ondemand.pages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdOndemandPages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['ondemand']['pages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['ondemand']['pages']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['ondemand']['pages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdOndemandPagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['ondemand']['pages']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdOndemandPagesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostUsersUserIdOndemandPagesMutationKey() {
  return ['users', '/users/{user_id}/ondemand/pages', 'POST'] as const
}

export function getPostUsersUserIdOndemandPagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['ondemand']['pages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['ondemand']['pages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['ondemand']['pages']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['ondemand']['pages']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdOndemandPagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).ondemand.pages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersUserIdOndemandPages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['ondemand']['pages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['ondemand']['pages']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.users>['ondemand']['pages']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['ondemand']['pages']['post']>[1]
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
    const mutationDefaults = getPostUsersUserIdOndemandPagesMutationOptions<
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

export function getUsersUserIdOndemandPurchasesQueryKey(
  params: Parameters<typeof client.users>[0],
) {
  return ['users', '/users/{user_id}/ondemand/purchases', params] as const
}

export function getUsersUserIdOndemandPurchasesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['ondemand']['purchases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['ondemand']['purchases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['ondemand']['purchases']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['ondemand']['purchases']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdOndemandPurchasesQueryKey>
  >({
    queryKey: getUsersUserIdOndemandPurchasesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .ondemand.purchases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdOndemandPurchases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['ondemand']['purchases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['ondemand']['purchases']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['ondemand']['purchases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdOndemandPurchasesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['ondemand']['purchases']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdOndemandPurchasesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUsersUserIdPicturesQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['pictures']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_id}/pictures', params, keyArgs] as const
}

export function getUsersUserIdPicturesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['pictures']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['pictures']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['pictures']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['pictures']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdPicturesQueryKey>
  >({
    queryKey: getUsersUserIdPicturesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .pictures.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdPictures<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['pictures']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['pictures']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['pictures']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdPicturesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['pictures']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdPicturesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostUsersUserIdPicturesMutationKey() {
  return ['users', '/users/{user_id}/pictures', 'POST'] as const
}

export function getPostUsersUserIdPicturesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['pictures']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['pictures']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['pictures']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['pictures']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdPicturesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).pictures.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersUserIdPictures<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['pictures']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['pictures']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.users>['pictures']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['pictures']['post']>[1]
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
    const mutationDefaults = getPostUsersUserIdPicturesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsersUserIdPicturesPortraitsetIdQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['pictures']>[0],
) {
  return ['users', '/users/{user_id}/pictures/{portraitset_id}', params, params2] as const
}

export function getUsersUserIdPicturesPortraitsetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['pictures']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['pictures']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['pictures']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['pictures']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['pictures']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdPicturesPortraitsetIdQueryKey>
  >({
    queryKey: getUsersUserIdPicturesPortraitsetIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .pictures(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdPicturesPortraitsetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['pictures']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['pictures']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['pictures']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['pictures']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdPicturesPortraitsetIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['pictures']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdPicturesPortraitsetIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteUsersUserIdPicturesPortraitsetIdMutationKey() {
  return ['users', '/users/{user_id}/pictures/{portraitset_id}', 'DELETE'] as const
}

export function getDeleteUsersUserIdPicturesPortraitsetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['pictures']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['pictures']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['pictures']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.users>['pictures']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>['pictures']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdPicturesPortraitsetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).pictures(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUsersUserIdPicturesPortraitsetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['pictures']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['pictures']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['pictures']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.users>['pictures']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users>['pictures']>['delete']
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
    const mutationDefaults = getDeleteUsersUserIdPicturesPortraitsetIdMutationOptions<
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

export function getPatchUsersUserIdPicturesPortraitsetIdMutationKey() {
  return ['users', '/users/{user_id}/pictures/{portraitset_id}', 'PATCH'] as const
}

export function getPatchUsersUserIdPicturesPortraitsetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['pictures']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['pictures']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['pictures']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.users>['pictures']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>['pictures']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersUserIdPicturesPortraitsetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).pictures(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchUsersUserIdPicturesPortraitsetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['pictures']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['pictures']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['pictures']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.users>['pictures']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users>['pictures']>['patch']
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
    const mutationDefaults = getPatchUsersUserIdPicturesPortraitsetIdMutationOptions<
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

export function getUsersUserIdPortfoliosQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['portfolios']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_id}/portfolios', params, keyArgs] as const
}

export function getUsersUserIdPortfoliosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['portfolios']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['portfolios']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['portfolios']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['portfolios']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdPortfoliosQueryKey>
  >({
    queryKey: getUsersUserIdPortfoliosQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .portfolios.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdPortfolios<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['portfolios']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['portfolios']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['portfolios']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdPortfoliosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['portfolios']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdPortfoliosQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUsersUserIdPortfoliosPortfolioIdQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['portfolios']>[0],
) {
  return ['users', '/users/{user_id}/portfolios/{portfolio_id}', params, params2] as const
}

export function getUsersUserIdPortfoliosPortfolioIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['portfolios']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['portfolios']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['portfolios']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['portfolios']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['portfolios']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdPortfoliosPortfolioIdQueryKey>
  >({
    queryKey: getUsersUserIdPortfoliosPortfolioIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .portfolios(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdPortfoliosPortfolioId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['portfolios']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['portfolios']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['portfolios']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['portfolios']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdPortfoliosPortfolioIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['portfolios']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdPortfoliosPortfolioIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getUsersUserIdPortfoliosPortfolioIdVideosQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['portfolios']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.users>['portfolios']>['videos']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'users',
    '/users/{user_id}/portfolios/{portfolio_id}/videos',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getUsersUserIdPortfoliosPortfolioIdVideosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['portfolios']>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['portfolios']>['videos']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['portfolios']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.users>['portfolios']>['videos']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.users>['portfolios']>['videos']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdPortfoliosPortfolioIdVideosQueryKey>
  >({
    queryKey: getUsersUserIdPortfoliosPortfolioIdVideosQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .portfolios(params2)
        .videos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdPortfoliosPortfolioIdVideos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['portfolios']>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['portfolios']>['videos']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['portfolios']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.users>['portfolios']>['videos']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdPortfoliosPortfolioIdVideosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.users>['portfolios']>['videos']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdPortfoliosPortfolioIdVideosQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getUsersUserIdPortfoliosPortfolioIdVideosVideoIdQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['portfolios']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['portfolios']>['videos']>[0],
) {
  return [
    'users',
    '/users/{user_id}/portfolios/{portfolio_id}/videos/{video_id}',
    params,
    params2,
    params3,
  ] as const
}

export function getUsersUserIdPortfoliosPortfolioIdVideosVideoIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.users>['portfolios']>['videos']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.users>['portfolios']>['videos']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['portfolios']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['portfolios']>['videos']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.users>['portfolios']>['videos']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.users>['portfolios']>['videos']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdPortfoliosPortfolioIdVideosVideoIdQueryKey>
  >({
    queryKey: getUsersUserIdPortfoliosPortfolioIdVideosVideoIdQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .portfolios(params2)
        .videos(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdPortfoliosPortfolioIdVideosVideoId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.users>['portfolios']>['videos']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.users>['portfolios']>['videos']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['portfolios']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.users>['portfolios']>['videos']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.users>['portfolios']>['videos']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdPortfoliosPortfolioIdVideosVideoIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.users>['portfolios']>['videos']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdPortfoliosPortfolioIdVideosVideoIdQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutUsersUserIdPortfoliosPortfolioIdVideosVideoIdMutationKey() {
  return ['users', '/users/{user_id}/portfolios/{portfolio_id}/videos/{video_id}', 'PUT'] as const
}

export function getPutUsersUserIdPortfoliosPortfolioIdVideosVideoIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.users>['portfolios']>['videos']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['portfolios']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['portfolios']>['videos']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.users>['portfolios']>['videos']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.users>['portfolios']>['videos']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.users>['portfolios']>['videos']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersUserIdPortfoliosPortfolioIdVideosVideoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .portfolios(params2)
        .videos(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutUsersUserIdPortfoliosPortfolioIdVideosVideoId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.users>['portfolios']>['videos']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['portfolios']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.users>['portfolios']>['videos']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.users>['portfolios']>['videos']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.users>['portfolios']>['videos']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.users>['portfolios']>['videos']>['put']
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
    const mutationDefaults = getPutUsersUserIdPortfoliosPortfolioIdVideosVideoIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteUsersUserIdPortfoliosPortfolioIdVideosVideoIdMutationKey() {
  return [
    'users',
    '/users/{user_id}/portfolios/{portfolio_id}/videos/{video_id}',
    'DELETE',
  ] as const
}

export function getDeleteUsersUserIdPortfoliosPortfolioIdVideosVideoIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.users>['portfolios']>['videos']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['portfolios']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['portfolios']>['videos']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.users>['portfolios']>['videos']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.users>['portfolios']>['videos']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.users>['portfolios']>['videos']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdPortfoliosPortfolioIdVideosVideoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .portfolios(params2)
        .videos(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUsersUserIdPortfoliosPortfolioIdVideosVideoId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.users>['portfolios']>['videos']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['portfolios']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.users>['portfolios']>['videos']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.users>['portfolios']>['videos']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['portfolios']>['videos']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['portfolios']>['videos']
              >['delete']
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
    const mutationDefaults = getDeleteUsersUserIdPortfoliosPortfolioIdVideosVideoIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsersUserIdPresetsQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['presets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_id}/presets', params, keyArgs] as const
}

export function getUsersUserIdPresetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['presets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['presets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['presets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['presets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdPresetsQueryKey>
  >({
    queryKey: getUsersUserIdPresetsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .presets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdPresets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['presets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['presets']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['presets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdPresetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['presets']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdPresetsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUsersUserIdPresetsPresetIdQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['presets']>[0],
) {
  return ['users', '/users/{user_id}/presets/{preset_id}', params, params2] as const
}

export function getUsersUserIdPresetsPresetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['presets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['presets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['presets']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['presets']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['presets']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdPresetsPresetIdQueryKey>
  >({
    queryKey: getUsersUserIdPresetsPresetIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .presets(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdPresetsPresetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['presets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['presets']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['presets']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['presets']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdPresetsPresetIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['presets']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdPresetsPresetIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPatchUsersUserIdPresetsPresetIdMutationKey() {
  return ['users', '/users/{user_id}/presets/{preset_id}', 'PATCH'] as const
}

export function getPatchUsersUserIdPresetsPresetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['presets']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['presets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['presets']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.users>['presets']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>['presets']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersUserIdPresetsPresetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).presets(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchUsersUserIdPresetsPresetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['presets']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['presets']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['presets']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.users>['presets']>['patch']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.users>['presets']>['patch']>[1]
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
    const mutationDefaults = getPatchUsersUserIdPresetsPresetIdMutationOptions<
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

export function getUsersUserIdPresetsPresetIdVideosQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['presets']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['presets']>['videos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_id}/presets/{preset_id}/videos', params, params2, keyArgs] as const
}

export function getUsersUserIdPresetsPresetIdVideosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['presets']>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['presets']>['videos']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['presets']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['presets']>['videos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['presets']>['videos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdPresetsPresetIdVideosQueryKey>
  >({
    queryKey: getUsersUserIdPresetsPresetIdVideosQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .presets(params2)
        .videos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdPresetsPresetIdVideos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['presets']>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['presets']>['videos']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['presets']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.users>['presets']>['videos']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdPresetsPresetIdVideosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['presets']>['videos']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdPresetsPresetIdVideosQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getUsersUserIdProjectsQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['projects']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_id}/projects', params, keyArgs] as const
}

export function getUsersUserIdProjectsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['projects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['projects']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['projects']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdProjectsQueryKey>
  >({
    queryKey: getUsersUserIdProjectsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .projects.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdProjects<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['projects']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['projects']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdProjectsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['projects']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdProjectsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostUsersUserIdProjectsMutationKey() {
  return ['users', '/users/{user_id}/projects', 'POST'] as const
}

export function getPostUsersUserIdProjectsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['projects']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['projects']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['projects']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['projects']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersUserIdProjects<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['projects']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['projects']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.users>['projects']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['projects']['post']>[1]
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
    const mutationDefaults = getPostUsersUserIdProjectsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsersUserIdProjectsProjectIdQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['projects']>[0],
) {
  return ['users', '/users/{user_id}/projects/{project_id}', params, params2] as const
}

export function getUsersUserIdProjectsProjectIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['projects']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['projects']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['projects']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['projects']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['projects']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdProjectsProjectIdQueryKey>
  >({
    queryKey: getUsersUserIdProjectsProjectIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .projects(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdProjectsProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['projects']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['projects']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['projects']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['projects']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdProjectsProjectIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['projects']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdProjectsProjectIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteUsersUserIdProjectsProjectIdMutationKey() {
  return ['users', '/users/{user_id}/projects/{project_id}', 'DELETE'] as const
}

export function getDeleteUsersUserIdProjectsProjectIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['projects']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['projects']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['projects']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.users>['projects']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>['projects']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdProjectsProjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).projects(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUsersUserIdProjectsProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['projects']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['projects']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['projects']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.users>['projects']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users>['projects']>['delete']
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
    const mutationDefaults = getDeleteUsersUserIdProjectsProjectIdMutationOptions<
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

export function getPatchUsersUserIdProjectsProjectIdMutationKey() {
  return ['users', '/users/{user_id}/projects/{project_id}', 'PATCH'] as const
}

export function getPatchUsersUserIdProjectsProjectIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['projects']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['projects']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['projects']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.users>['projects']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>['projects']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersUserIdProjectsProjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).projects(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchUsersUserIdProjectsProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['projects']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['projects']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['projects']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.users>['projects']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users>['projects']>['patch']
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
    const mutationDefaults = getPatchUsersUserIdProjectsProjectIdMutationOptions<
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

export function getUsersUserIdProjectsProjectIdVideosQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['projects']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['projects']>['videos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'users',
    '/users/{user_id}/projects/{project_id}/videos',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getUsersUserIdProjectsProjectIdVideosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['projects']>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['projects']>['videos']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['projects']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['projects']>['videos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['projects']>['videos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdProjectsProjectIdVideosQueryKey>
  >({
    queryKey: getUsersUserIdProjectsProjectIdVideosQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .projects(params2)
        .videos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdProjectsProjectIdVideos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['projects']>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['projects']>['videos']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['projects']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.users>['projects']>['videos']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdProjectsProjectIdVideosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.users>['projects']>['videos']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdProjectsProjectIdVideosQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutUsersUserIdProjectsProjectIdVideosMutationKey() {
  return ['users', '/users/{user_id}/projects/{project_id}/videos', 'PUT'] as const
}

export function getPutUsersUserIdProjectsProjectIdVideosMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['projects']>['videos']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['projects']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['projects']>['videos']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.users>['projects']>['videos']['put']>[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.users>['projects']>['videos']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersUserIdProjectsProjectIdVideosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).projects(params2).videos.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutUsersUserIdProjectsProjectIdVideos<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['projects']>['videos']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['projects']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.users>['projects']>['videos']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.users>['projects']>['videos']['put']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.users>['projects']>['videos']['put']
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
    const mutationDefaults = getPutUsersUserIdProjectsProjectIdVideosMutationOptions<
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

export function getDeleteUsersUserIdProjectsProjectIdVideosMutationKey() {
  return ['users', '/users/{user_id}/projects/{project_id}/videos', 'DELETE'] as const
}

export function getDeleteUsersUserIdProjectsProjectIdVideosMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['projects']>['videos']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['projects']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.users>['projects']>['videos']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.users>['projects']>['videos']['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.users>['projects']>['videos']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdProjectsProjectIdVideosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .projects(params2)
        .videos.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUsersUserIdProjectsProjectIdVideos<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['projects']>['videos']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['projects']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['projects']>['videos']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.users>['projects']>['videos']['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.users>['projects']>['videos']['delete']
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
    const mutationDefaults = getDeleteUsersUserIdProjectsProjectIdVideosMutationOptions<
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

export function getPutUsersUserIdProjectsProjectIdVideosVideoIdMutationKey() {
  return ['users', '/users/{user_id}/projects/{project_id}/videos/{video_id}', 'PUT'] as const
}

export function getPutUsersUserIdProjectsProjectIdVideosVideoIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.users>['projects']>['videos']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['projects']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['projects']>['videos']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.users>['projects']>['videos']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.users>['projects']>['videos']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.users>['projects']>['videos']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersUserIdProjectsProjectIdVideosVideoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .projects(params2)
        .videos(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutUsersUserIdProjectsProjectIdVideosVideoId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.users>['projects']>['videos']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['projects']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.users>['projects']>['videos']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.users>['projects']>['videos']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.users>['projects']>['videos']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.users>['projects']>['videos']>['put']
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
    const mutationDefaults = getPutUsersUserIdProjectsProjectIdVideosVideoIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteUsersUserIdProjectsProjectIdVideosVideoIdMutationKey() {
  return ['users', '/users/{user_id}/projects/{project_id}/videos/{video_id}', 'DELETE'] as const
}

export function getDeleteUsersUserIdProjectsProjectIdVideosVideoIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.users>['projects']>['videos']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['projects']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['projects']>['videos']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.users>['projects']>['videos']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.users>['projects']>['videos']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.users>['projects']>['videos']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdProjectsProjectIdVideosVideoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .projects(params2)
        .videos(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUsersUserIdProjectsProjectIdVideosVideoId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.users>['projects']>['videos']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['projects']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.users>['projects']>['videos']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.users>['projects']>['videos']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['projects']>['videos']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['projects']>['videos']
              >['delete']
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
    const mutationDefaults = getDeleteUsersUserIdProjectsProjectIdVideosVideoIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsersUserIdUploadsUploadIdQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['uploads']>[0],
) {
  return ['users', '/users/{user_id}/uploads/{upload_id}', params, params2] as const
}

export function getUsersUserIdUploadsUploadIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['uploads']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['uploads']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['uploads']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['uploads']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['uploads']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdUploadsUploadIdQueryKey>
  >({
    queryKey: getUsersUserIdUploadsUploadIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .uploads(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdUploadsUploadId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['uploads']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['uploads']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['uploads']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['uploads']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdUploadsUploadIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['uploads']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdUploadsUploadIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteUsersUserIdUploadsUploadIdMutationKey() {
  return ['users', '/users/{user_id}/uploads/{upload_id}', 'DELETE'] as const
}

export function getDeleteUsersUserIdUploadsUploadIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['uploads']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['uploads']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['uploads']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.users>['uploads']>['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.users>['uploads']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdUploadsUploadIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).uploads(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUsersUserIdUploadsUploadId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['uploads']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['uploads']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['uploads']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.users>['uploads']>['delete']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client.users>['uploads']>['delete']>[1]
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
    const mutationDefaults = getDeleteUsersUserIdUploadsUploadIdMutationOptions<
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

export function getUsersUserIdVideosQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['videos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_id}/videos', params, keyArgs] as const
}

export function getUsersUserIdVideosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['videos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['videos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['videos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdVideosQueryKey>
  >({
    queryKey: getUsersUserIdVideosQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .videos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdVideos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['videos']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['videos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdVideosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['videos']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersUserIdVideosQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostUsersUserIdVideosMutationKey() {
  return ['users', '/users/{user_id}/videos', 'POST'] as const
}

export function getPostUsersUserIdVideosMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['videos']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['videos']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['videos']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['videos']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdVideosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).videos.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersUserIdVideos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['videos']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['videos']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.users>['videos']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['videos']['post']>[1]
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
    const mutationDefaults = getPostUsersUserIdVideosMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsersUserIdVideosVideoIdQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['videos']>[0],
) {
  return ['users', '/users/{user_id}/videos/{video_id}', params, params2] as const
}

export function getUsersUserIdVideosVideoIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['videos']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['videos']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['videos']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['videos']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['videos']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdVideosVideoIdQueryKey>
  >({
    queryKey: getUsersUserIdVideosVideoIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .videos(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdVideosVideoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['videos']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['videos']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['videos']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['videos']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdVideosVideoIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['videos']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdVideosVideoIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUsersUserIdWatchlaterQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['watchlater']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_id}/watchlater', params, keyArgs] as const
}

export function getUsersUserIdWatchlaterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['watchlater']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['watchlater']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['watchlater']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['watchlater']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdWatchlaterQueryKey>
  >({
    queryKey: getUsersUserIdWatchlaterQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .watchlater.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdWatchlater<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['watchlater']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['watchlater']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['watchlater']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdWatchlaterQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['watchlater']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdWatchlaterQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUsersUserIdWatchlaterVideoIdQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['watchlater']>[0],
) {
  return ['users', '/users/{user_id}/watchlater/{video_id}', params, params2] as const
}

export function getUsersUserIdWatchlaterVideoIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['watchlater']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['watchlater']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['watchlater']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['watchlater']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['watchlater']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdWatchlaterVideoIdQueryKey>
  >({
    queryKey: getUsersUserIdWatchlaterVideoIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .watchlater(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdWatchlaterVideoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['watchlater']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['watchlater']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['watchlater']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['watchlater']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdWatchlaterVideoIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['watchlater']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdWatchlaterVideoIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutUsersUserIdWatchlaterVideoIdMutationKey() {
  return ['users', '/users/{user_id}/watchlater/{video_id}', 'PUT'] as const
}

export function getPutUsersUserIdWatchlaterVideoIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['watchlater']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['watchlater']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['watchlater']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.users>['watchlater']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>['watchlater']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersUserIdWatchlaterVideoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).watchlater(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutUsersUserIdWatchlaterVideoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['watchlater']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['watchlater']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['watchlater']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.users>['watchlater']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users>['watchlater']>['put']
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
    const mutationDefaults = getPutUsersUserIdWatchlaterVideoIdMutationOptions<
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

export function getDeleteUsersUserIdWatchlaterVideoIdMutationKey() {
  return ['users', '/users/{user_id}/watchlater/{video_id}', 'DELETE'] as const
}

export function getDeleteUsersUserIdWatchlaterVideoIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['watchlater']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['watchlater']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['watchlater']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.users>['watchlater']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>['watchlater']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdWatchlaterVideoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).watchlater(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUsersUserIdWatchlaterVideoId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['watchlater']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['watchlater']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.users>['watchlater']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.users>['watchlater']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users>['watchlater']>['delete']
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
    const mutationDefaults = getDeleteUsersUserIdWatchlaterVideoIdMutationOptions<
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

export function getVideosQueryKey(options: Parameters<typeof client.videos.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['videos', '/videos', keyArgs] as const
}

export function getVideosQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.videos.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.videos.get>>['error'], null>,
>(options: Parameters<typeof client.videos.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.videos.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVideosQueryKey>
  >({
    queryKey: getVideosQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.videos.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVideos<
  TData = Extract<Awaited<ReturnType<typeof client.videos.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.videos.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.videos.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getVideosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.videos.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getVideosQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getVideosVideoIdQueryKey(params: Parameters<typeof client.videos>[0]) {
  return ['videos', '/videos/{video_id}', params] as const
}

export function getVideosVideoIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.videos>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.videos>[0],
  options?: Parameters<ReturnType<typeof client.videos>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.videos>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVideosVideoIdQueryKey>
  >({
    queryKey: getVideosVideoIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .videos(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVideosVideoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.videos>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.videos>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videos>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVideosVideoIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.videos>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getVideosVideoIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteVideosVideoIdMutationKey() {
  return ['videos', '/videos/{video_id}', 'DELETE'] as const
}

export function getDeleteVideosVideoIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.videos>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.videos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.videos>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.videos>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.videos>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVideosVideoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.videos(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteVideosVideoId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.videos>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.videos>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videos>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.videos>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.videos>['delete']>[1]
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
    const mutationDefaults = getDeleteVideosVideoIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchVideosVideoIdMutationKey() {
  return ['videos', '/videos/{video_id}', 'PATCH'] as const
}

export function getPatchVideosVideoIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.videos>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.videos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.videos>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.videos>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.videos>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchVideosVideoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.videos(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchVideosVideoId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.videos>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.videos>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videos>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.videos>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.videos>['patch']>[1]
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
    const mutationDefaults = getPatchVideosVideoIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVideosVideoIdAvailableAlbumsQueryKey(
  params: Parameters<typeof client.videos>[0],
  options?: Parameters<ReturnType<typeof client.videos>['available_albums']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['videos', '/videos/{video_id}/available_albums', params, keyArgs] as const
}

export function getVideosVideoIdAvailableAlbumsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videos>['available_albums']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['available_albums']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.videos>[0],
  options?: Parameters<ReturnType<typeof client.videos>['available_albums']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.videos>['available_albums']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVideosVideoIdAvailableAlbumsQueryKey>
  >({
    queryKey: getVideosVideoIdAvailableAlbumsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .videos(params)
        .available_albums.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVideosVideoIdAvailableAlbums<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videos>['available_albums']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['available_albums']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.videos>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videos>['available_albums']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVideosVideoIdAvailableAlbumsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.videos>['available_albums']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVideosVideoIdAvailableAlbumsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getVideosVideoIdAvailableChannelsQueryKey(
  params: Parameters<typeof client.videos>[0],
) {
  return ['videos', '/videos/{video_id}/available_channels', params] as const
}

export function getVideosVideoIdAvailableChannelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videos>['available_channels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['available_channels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.videos>[0],
  options?: Parameters<ReturnType<typeof client.videos>['available_channels']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.videos>['available_channels']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVideosVideoIdAvailableChannelsQueryKey>
  >({
    queryKey: getVideosVideoIdAvailableChannelsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .videos(params)
        .available_channels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVideosVideoIdAvailableChannels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videos>['available_channels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['available_channels']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.videos>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videos>['available_channels']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVideosVideoIdAvailableChannelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.videos>['available_channels']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVideosVideoIdAvailableChannelsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getVideosVideoIdCategoriesQueryKey(params: Parameters<typeof client.videos>[0]) {
  return ['videos', '/videos/{video_id}/categories', params] as const
}

export function getVideosVideoIdCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videos>['categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['categories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.videos>[0],
  options?: Parameters<ReturnType<typeof client.videos>['categories']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.videos>['categories']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVideosVideoIdCategoriesQueryKey>
  >({
    queryKey: getVideosVideoIdCategoriesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .videos(params)
        .categories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVideosVideoIdCategories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videos>['categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['categories']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.videos>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videos>['categories']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVideosVideoIdCategoriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.videos>['categories']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVideosVideoIdCategoriesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutVideosVideoIdCategoriesMutationKey() {
  return ['videos', '/videos/{video_id}/categories', 'PUT'] as const
}

export function getPutVideosVideoIdCategoriesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['categories']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.videos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.videos>['categories']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.videos>['categories']['put']>[0]
      options?: Parameters<ReturnType<typeof client.videos>['categories']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVideosVideoIdCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.videos(params).categories.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutVideosVideoIdCategories<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['categories']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.videos>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videos>['categories']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.videos>['categories']['put']>[0]
            options?: Parameters<ReturnType<typeof client.videos>['categories']['put']>[1]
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
    const mutationDefaults = getPutVideosVideoIdCategoriesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVideosVideoIdCommentsQueryKey(
  params: Parameters<typeof client.videos>[0],
  options?: Parameters<ReturnType<typeof client.videos>['comments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['videos', '/videos/{video_id}/comments', params, keyArgs] as const
}

export function getVideosVideoIdCommentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videos>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.videos>[0],
  options?: Parameters<ReturnType<typeof client.videos>['comments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.videos>['comments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVideosVideoIdCommentsQueryKey>
  >({
    queryKey: getVideosVideoIdCommentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .videos(params)
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVideosVideoIdComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videos>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['comments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.videos>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videos>['comments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVideosVideoIdCommentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.videos>['comments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVideosVideoIdCommentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostVideosVideoIdCommentsMutationKey() {
  return ['videos', '/videos/{video_id}/comments', 'POST'] as const
}

export function getPostVideosVideoIdCommentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.videos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.videos>['comments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.videos>['comments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.videos>['comments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVideosVideoIdCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.videos(params).comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVideosVideoIdComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.videos>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videos>['comments']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.videos>['comments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.videos>['comments']['post']>[1]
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
    const mutationDefaults = getPostVideosVideoIdCommentsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVideosVideoIdCommentsCommentIdQueryKey(
  params: Parameters<typeof client.videos>[0],
  params2: Parameters<ReturnType<typeof client.videos>['comments']>[0],
) {
  return ['videos', '/videos/{video_id}/comments/{comment_id}', params, params2] as const
}

export function getVideosVideoIdCommentsCommentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['comments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['comments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.videos>[0],
  params2: Parameters<ReturnType<typeof client.videos>['comments']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.videos>['comments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['comments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVideosVideoIdCommentsCommentIdQueryKey>
  >({
    queryKey: getVideosVideoIdCommentsCommentIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .videos(params)
        .comments(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVideosVideoIdCommentsCommentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['comments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['comments']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.videos>[0],
  params2: () => Parameters<ReturnType<typeof client.videos>['comments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['comments']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVideosVideoIdCommentsCommentIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.videos>['comments']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVideosVideoIdCommentsCommentIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteVideosVideoIdCommentsCommentIdMutationKey() {
  return ['videos', '/videos/{video_id}/comments/{comment_id}', 'DELETE'] as const
}

export function getDeleteVideosVideoIdCommentsCommentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.videos>['comments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.videos>[0],
  params2: Parameters<ReturnType<typeof client.videos>['comments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['comments']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.videos>['comments']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.videos>['comments']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVideosVideoIdCommentsCommentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.videos(params).comments(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteVideosVideoIdCommentsCommentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.videos>['comments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.videos>[0],
  params2: () => Parameters<ReturnType<typeof client.videos>['comments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['comments']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.videos>['comments']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.videos>['comments']>['delete']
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
    const mutationDefaults = getDeleteVideosVideoIdCommentsCommentIdMutationOptions<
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

export function getPatchVideosVideoIdCommentsCommentIdMutationKey() {
  return ['videos', '/videos/{video_id}/comments/{comment_id}', 'PATCH'] as const
}

export function getPatchVideosVideoIdCommentsCommentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['comments']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.videos>[0],
  params2: Parameters<ReturnType<typeof client.videos>['comments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['comments']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.videos>['comments']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.videos>['comments']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchVideosVideoIdCommentsCommentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.videos(params).comments(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchVideosVideoIdCommentsCommentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['comments']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.videos>[0],
  params2: () => Parameters<ReturnType<typeof client.videos>['comments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['comments']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.videos>['comments']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.videos>['comments']>['patch']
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
    const mutationDefaults = getPatchVideosVideoIdCommentsCommentIdMutationOptions<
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

export function getVideosVideoIdCommentsCommentIdRepliesQueryKey(
  params: Parameters<typeof client.videos>[0],
  params2: Parameters<ReturnType<typeof client.videos>['comments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.videos>['comments']>['replies']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'videos',
    '/videos/{video_id}/comments/{comment_id}/replies',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getVideosVideoIdCommentsCommentIdRepliesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['comments']>['replies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.videos>['comments']>['replies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.videos>[0],
  params2: Parameters<ReturnType<typeof client.videos>['comments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.videos>['comments']>['replies']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.videos>['comments']>['replies']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVideosVideoIdCommentsCommentIdRepliesQueryKey>
  >({
    queryKey: getVideosVideoIdCommentsCommentIdRepliesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .videos(params)
        .comments(params2)
        .replies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVideosVideoIdCommentsCommentIdReplies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['comments']>['replies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.videos>['comments']>['replies']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.videos>[0],
  params2: () => Parameters<ReturnType<typeof client.videos>['comments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.videos>['comments']>['replies']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVideosVideoIdCommentsCommentIdRepliesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.videos>['comments']>['replies']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVideosVideoIdCommentsCommentIdRepliesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostVideosVideoIdCommentsCommentIdRepliesMutationKey() {
  return ['videos', '/videos/{video_id}/comments/{comment_id}/replies', 'POST'] as const
}

export function getPostVideosVideoIdCommentsCommentIdRepliesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.videos>['comments']>['replies']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.videos>[0],
  params2: Parameters<ReturnType<typeof client.videos>['comments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.videos>['comments']>['replies']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.videos>['comments']>['replies']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.videos>['comments']>['replies']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVideosVideoIdCommentsCommentIdRepliesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .videos(params)
        .comments(params2)
        .replies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVideosVideoIdCommentsCommentIdReplies<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.videos>['comments']>['replies']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.videos>[0],
  params2: () => Parameters<ReturnType<typeof client.videos>['comments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.videos>['comments']>['replies']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.videos>['comments']>['replies']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.videos>['comments']>['replies']['post']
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
    const mutationDefaults = getPostVideosVideoIdCommentsCommentIdRepliesMutationOptions<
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

export function getVideosVideoIdCreditsQueryKey(
  params: Parameters<typeof client.videos>[0],
  options?: Parameters<ReturnType<typeof client.videos>['credits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['videos', '/videos/{video_id}/credits', params, keyArgs] as const
}

export function getVideosVideoIdCreditsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videos>['credits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['credits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.videos>[0],
  options?: Parameters<ReturnType<typeof client.videos>['credits']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.videos>['credits']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVideosVideoIdCreditsQueryKey>
  >({
    queryKey: getVideosVideoIdCreditsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .videos(params)
        .credits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVideosVideoIdCredits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videos>['credits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['credits']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.videos>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videos>['credits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVideosVideoIdCreditsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.videos>['credits']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVideosVideoIdCreditsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostVideosVideoIdCreditsMutationKey() {
  return ['videos', '/videos/{video_id}/credits', 'POST'] as const
}

export function getPostVideosVideoIdCreditsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['credits']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.videos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.videos>['credits']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.videos>['credits']['post']>[0]
      options?: Parameters<ReturnType<typeof client.videos>['credits']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVideosVideoIdCreditsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.videos(params).credits.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVideosVideoIdCredits<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['credits']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.videos>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videos>['credits']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.videos>['credits']['post']>[0]
            options?: Parameters<ReturnType<typeof client.videos>['credits']['post']>[1]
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
    const mutationDefaults = getPostVideosVideoIdCreditsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVideosVideoIdCreditsCreditIdQueryKey(
  params: Parameters<typeof client.videos>[0],
  params2: Parameters<ReturnType<typeof client.videos>['credits']>[0],
) {
  return ['videos', '/videos/{video_id}/credits/{credit_id}', params, params2] as const
}

export function getVideosVideoIdCreditsCreditIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['credits']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['credits']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.videos>[0],
  params2: Parameters<ReturnType<typeof client.videos>['credits']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.videos>['credits']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['credits']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVideosVideoIdCreditsCreditIdQueryKey>
  >({
    queryKey: getVideosVideoIdCreditsCreditIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .videos(params)
        .credits(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVideosVideoIdCreditsCreditId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['credits']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['credits']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.videos>[0],
  params2: () => Parameters<ReturnType<typeof client.videos>['credits']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['credits']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVideosVideoIdCreditsCreditIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.videos>['credits']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVideosVideoIdCreditsCreditIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteVideosVideoIdCreditsCreditIdMutationKey() {
  return ['videos', '/videos/{video_id}/credits/{credit_id}', 'DELETE'] as const
}

export function getDeleteVideosVideoIdCreditsCreditIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['credits']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.videos>[0],
  params2: Parameters<ReturnType<typeof client.videos>['credits']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['credits']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.videos>['credits']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.videos>['credits']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVideosVideoIdCreditsCreditIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.videos(params).credits(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteVideosVideoIdCreditsCreditId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['credits']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.videos>[0],
  params2: () => Parameters<ReturnType<typeof client.videos>['credits']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['credits']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.videos>['credits']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.videos>['credits']>['delete']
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
    const mutationDefaults = getDeleteVideosVideoIdCreditsCreditIdMutationOptions<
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

export function getPatchVideosVideoIdCreditsCreditIdMutationKey() {
  return ['videos', '/videos/{video_id}/credits/{credit_id}', 'PATCH'] as const
}

export function getPatchVideosVideoIdCreditsCreditIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['credits']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.videos>[0],
  params2: Parameters<ReturnType<typeof client.videos>['credits']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['credits']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.videos>['credits']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.videos>['credits']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchVideosVideoIdCreditsCreditIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.videos(params).credits(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchVideosVideoIdCreditsCreditId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['credits']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.videos>[0],
  params2: () => Parameters<ReturnType<typeof client.videos>['credits']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['credits']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.videos>['credits']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.videos>['credits']>['patch']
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
    const mutationDefaults = getPatchVideosVideoIdCreditsCreditIdMutationOptions<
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

export function getVideosVideoIdLikesQueryKey(
  params: Parameters<typeof client.videos>[0],
  options?: Parameters<ReturnType<typeof client.videos>['likes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['videos', '/videos/{video_id}/likes', params, keyArgs] as const
}

export function getVideosVideoIdLikesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videos>['likes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['likes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.videos>[0],
  options?: Parameters<ReturnType<typeof client.videos>['likes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.videos>['likes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVideosVideoIdLikesQueryKey>
  >({
    queryKey: getVideosVideoIdLikesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .videos(params)
        .likes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVideosVideoIdLikes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videos>['likes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['likes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.videos>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videos>['likes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVideosVideoIdLikesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.videos>['likes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVideosVideoIdLikesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getVideosVideoIdPicturesQueryKey(
  params: Parameters<typeof client.videos>[0],
  options?: Parameters<ReturnType<typeof client.videos>['pictures']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['videos', '/videos/{video_id}/pictures', params, keyArgs] as const
}

export function getVideosVideoIdPicturesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videos>['pictures']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['pictures']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.videos>[0],
  options?: Parameters<ReturnType<typeof client.videos>['pictures']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.videos>['pictures']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVideosVideoIdPicturesQueryKey>
  >({
    queryKey: getVideosVideoIdPicturesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .videos(params)
        .pictures.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVideosVideoIdPictures<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videos>['pictures']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['pictures']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.videos>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videos>['pictures']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVideosVideoIdPicturesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.videos>['pictures']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVideosVideoIdPicturesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostVideosVideoIdPicturesMutationKey() {
  return ['videos', '/videos/{video_id}/pictures', 'POST'] as const
}

export function getPostVideosVideoIdPicturesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['pictures']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.videos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.videos>['pictures']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.videos>['pictures']['post']>[0]
      options?: Parameters<ReturnType<typeof client.videos>['pictures']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVideosVideoIdPicturesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.videos(params).pictures.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVideosVideoIdPictures<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['pictures']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.videos>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videos>['pictures']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.videos>['pictures']['post']>[0]
            options?: Parameters<ReturnType<typeof client.videos>['pictures']['post']>[1]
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
    const mutationDefaults = getPostVideosVideoIdPicturesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVideosVideoIdPicturesPictureIdQueryKey(
  params: Parameters<typeof client.videos>[0],
  params2: Parameters<ReturnType<typeof client.videos>['pictures']>[0],
) {
  return ['videos', '/videos/{video_id}/pictures/{picture_id}', params, params2] as const
}

export function getVideosVideoIdPicturesPictureIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['pictures']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['pictures']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.videos>[0],
  params2: Parameters<ReturnType<typeof client.videos>['pictures']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.videos>['pictures']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['pictures']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVideosVideoIdPicturesPictureIdQueryKey>
  >({
    queryKey: getVideosVideoIdPicturesPictureIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .videos(params)
        .pictures(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVideosVideoIdPicturesPictureId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['pictures']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['pictures']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.videos>[0],
  params2: () => Parameters<ReturnType<typeof client.videos>['pictures']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['pictures']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVideosVideoIdPicturesPictureIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.videos>['pictures']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVideosVideoIdPicturesPictureIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteVideosVideoIdPicturesPictureIdMutationKey() {
  return ['videos', '/videos/{video_id}/pictures/{picture_id}', 'DELETE'] as const
}

export function getDeleteVideosVideoIdPicturesPictureIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.videos>['pictures']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.videos>[0],
  params2: Parameters<ReturnType<typeof client.videos>['pictures']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['pictures']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.videos>['pictures']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.videos>['pictures']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVideosVideoIdPicturesPictureIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.videos(params).pictures(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteVideosVideoIdPicturesPictureId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.videos>['pictures']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.videos>[0],
  params2: () => Parameters<ReturnType<typeof client.videos>['pictures']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['pictures']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.videos>['pictures']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.videos>['pictures']>['delete']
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
    const mutationDefaults = getDeleteVideosVideoIdPicturesPictureIdMutationOptions<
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

export function getPatchVideosVideoIdPicturesPictureIdMutationKey() {
  return ['videos', '/videos/{video_id}/pictures/{picture_id}', 'PATCH'] as const
}

export function getPatchVideosVideoIdPicturesPictureIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['pictures']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.videos>[0],
  params2: Parameters<ReturnType<typeof client.videos>['pictures']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['pictures']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.videos>['pictures']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.videos>['pictures']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchVideosVideoIdPicturesPictureIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.videos(params).pictures(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchVideosVideoIdPicturesPictureId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['pictures']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.videos>[0],
  params2: () => Parameters<ReturnType<typeof client.videos>['pictures']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['pictures']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.videos>['pictures']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.videos>['pictures']>['patch']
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
    const mutationDefaults = getPatchVideosVideoIdPicturesPictureIdMutationOptions<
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

export function getVideosVideoIdPresetsPresetIdQueryKey(
  params: Parameters<typeof client.videos>[0],
  params2: Parameters<ReturnType<typeof client.videos>['presets']>[0],
) {
  return ['videos', '/videos/{video_id}/presets/{preset_id}', params, params2] as const
}

export function getVideosVideoIdPresetsPresetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['presets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['presets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.videos>[0],
  params2: Parameters<ReturnType<typeof client.videos>['presets']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.videos>['presets']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['presets']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVideosVideoIdPresetsPresetIdQueryKey>
  >({
    queryKey: getVideosVideoIdPresetsPresetIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .videos(params)
        .presets(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVideosVideoIdPresetsPresetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['presets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['presets']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.videos>[0],
  params2: () => Parameters<ReturnType<typeof client.videos>['presets']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['presets']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVideosVideoIdPresetsPresetIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.videos>['presets']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVideosVideoIdPresetsPresetIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutVideosVideoIdPresetsPresetIdMutationKey() {
  return ['videos', '/videos/{video_id}/presets/{preset_id}', 'PUT'] as const
}

export function getPutVideosVideoIdPresetsPresetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['presets']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.videos>[0],
  params2: Parameters<ReturnType<typeof client.videos>['presets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['presets']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.videos>['presets']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.videos>['presets']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVideosVideoIdPresetsPresetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.videos(params).presets(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutVideosVideoIdPresetsPresetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['presets']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.videos>[0],
  params2: () => Parameters<ReturnType<typeof client.videos>['presets']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['presets']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.videos>['presets']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.videos>['presets']>['put']>[1]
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
    const mutationDefaults = getPutVideosVideoIdPresetsPresetIdMutationOptions<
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

export function getDeleteVideosVideoIdPresetsPresetIdMutationKey() {
  return ['videos', '/videos/{video_id}/presets/{preset_id}', 'DELETE'] as const
}

export function getDeleteVideosVideoIdPresetsPresetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['presets']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.videos>[0],
  params2: Parameters<ReturnType<typeof client.videos>['presets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['presets']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.videos>['presets']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.videos>['presets']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVideosVideoIdPresetsPresetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.videos(params).presets(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteVideosVideoIdPresetsPresetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['presets']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.videos>[0],
  params2: () => Parameters<ReturnType<typeof client.videos>['presets']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['presets']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.videos>['presets']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.videos>['presets']>['delete']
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
    const mutationDefaults = getDeleteVideosVideoIdPresetsPresetIdMutationOptions<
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

export function getVideosVideoIdPrivacyDomainsQueryKey(
  params: Parameters<typeof client.videos>[0],
  options?: Parameters<ReturnType<typeof client.videos>['privacy']['domains']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['videos', '/videos/{video_id}/privacy/domains', params, keyArgs] as const
}

export function getVideosVideoIdPrivacyDomainsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videos>['privacy']['domains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['privacy']['domains']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.videos>[0],
  options?: Parameters<ReturnType<typeof client.videos>['privacy']['domains']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.videos>['privacy']['domains']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVideosVideoIdPrivacyDomainsQueryKey>
  >({
    queryKey: getVideosVideoIdPrivacyDomainsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .videos(params)
        .privacy.domains.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVideosVideoIdPrivacyDomains<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videos>['privacy']['domains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['privacy']['domains']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.videos>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videos>['privacy']['domains']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVideosVideoIdPrivacyDomainsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.videos>['privacy']['domains']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVideosVideoIdPrivacyDomainsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutVideosVideoIdPrivacyDomainsDomainMutationKey() {
  return ['videos', '/videos/{video_id}/privacy/domains/{domain}', 'PUT'] as const
}

export function getPutVideosVideoIdPrivacyDomainsDomainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.videos>['privacy']['domains']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.videos>[0],
  params2: Parameters<ReturnType<typeof client.videos>['privacy']['domains']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.videos>['privacy']['domains']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.videos>['privacy']['domains']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.videos>['privacy']['domains']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVideosVideoIdPrivacyDomainsDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .videos(params)
        .privacy.domains(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutVideosVideoIdPrivacyDomainsDomain<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.videos>['privacy']['domains']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.videos>[0],
  params2: () => Parameters<ReturnType<typeof client.videos>['privacy']['domains']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.videos>['privacy']['domains']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.videos>['privacy']['domains']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.videos>['privacy']['domains']>['put']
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
    const mutationDefaults = getPutVideosVideoIdPrivacyDomainsDomainMutationOptions<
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

export function getDeleteVideosVideoIdPrivacyDomainsDomainMutationKey() {
  return ['videos', '/videos/{video_id}/privacy/domains/{domain}', 'DELETE'] as const
}

export function getDeleteVideosVideoIdPrivacyDomainsDomainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.videos>['privacy']['domains']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.videos>[0],
  params2: Parameters<ReturnType<typeof client.videos>['privacy']['domains']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.videos>['privacy']['domains']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.videos>['privacy']['domains']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.videos>['privacy']['domains']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVideosVideoIdPrivacyDomainsDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .videos(params)
        .privacy.domains(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteVideosVideoIdPrivacyDomainsDomain<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.videos>['privacy']['domains']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.videos>[0],
  params2: () => Parameters<ReturnType<typeof client.videos>['privacy']['domains']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.videos>['privacy']['domains']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.videos>['privacy']['domains']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.videos>['privacy']['domains']>['delete']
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
    const mutationDefaults = getDeleteVideosVideoIdPrivacyDomainsDomainMutationOptions<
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

export function getVideosVideoIdPrivacyUsersQueryKey(
  params: Parameters<typeof client.videos>[0],
  options?: Parameters<ReturnType<typeof client.videos>['privacy']['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['videos', '/videos/{video_id}/privacy/users', params, keyArgs] as const
}

export function getVideosVideoIdPrivacyUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videos>['privacy']['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['privacy']['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.videos>[0],
  options?: Parameters<ReturnType<typeof client.videos>['privacy']['users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.videos>['privacy']['users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVideosVideoIdPrivacyUsersQueryKey>
  >({
    queryKey: getVideosVideoIdPrivacyUsersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .videos(params)
        .privacy.users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVideosVideoIdPrivacyUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videos>['privacy']['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['privacy']['users']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.videos>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videos>['privacy']['users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVideosVideoIdPrivacyUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.videos>['privacy']['users']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVideosVideoIdPrivacyUsersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutVideosVideoIdPrivacyUsersMutationKey() {
  return ['videos', '/videos/{video_id}/privacy/users', 'PUT'] as const
}

export function getPutVideosVideoIdPrivacyUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['privacy']['users']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.videos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.videos>['privacy']['users']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.videos>['privacy']['users']['put']>[0]
      options?: Parameters<ReturnType<typeof client.videos>['privacy']['users']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVideosVideoIdPrivacyUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.videos(params).privacy.users.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutVideosVideoIdPrivacyUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['privacy']['users']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.videos>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videos>['privacy']['users']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.videos>['privacy']['users']['put']>[0]
            options?: Parameters<ReturnType<typeof client.videos>['privacy']['users']['put']>[1]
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
    const mutationDefaults = getPutVideosVideoIdPrivacyUsersMutationOptions<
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

export function getPutVideosVideoIdPrivacyUsersUserIdMutationKey() {
  return ['videos', '/videos/{video_id}/privacy/users/{user_id}', 'PUT'] as const
}

export function getPutVideosVideoIdPrivacyUsersUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.videos>['privacy']['users']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.videos>[0],
  params2: Parameters<ReturnType<typeof client.videos>['privacy']['users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['privacy']['users']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.videos>['privacy']['users']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.videos>['privacy']['users']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVideosVideoIdPrivacyUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.videos(params).privacy.users(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutVideosVideoIdPrivacyUsersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.videos>['privacy']['users']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.videos>[0],
  params2: () => Parameters<ReturnType<typeof client.videos>['privacy']['users']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.videos>['privacy']['users']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.videos>['privacy']['users']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.videos>['privacy']['users']>['put']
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
    const mutationDefaults = getPutVideosVideoIdPrivacyUsersUserIdMutationOptions<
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

export function getDeleteVideosVideoIdPrivacyUsersUserIdMutationKey() {
  return ['videos', '/videos/{video_id}/privacy/users/{user_id}', 'DELETE'] as const
}

export function getDeleteVideosVideoIdPrivacyUsersUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.videos>['privacy']['users']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.videos>[0],
  params2: Parameters<ReturnType<typeof client.videos>['privacy']['users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.videos>['privacy']['users']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.videos>['privacy']['users']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.videos>['privacy']['users']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVideosVideoIdPrivacyUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .videos(params)
        .privacy.users(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteVideosVideoIdPrivacyUsersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.videos>['privacy']['users']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.videos>[0],
  params2: () => Parameters<ReturnType<typeof client.videos>['privacy']['users']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.videos>['privacy']['users']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.videos>['privacy']['users']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.videos>['privacy']['users']>['delete']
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
    const mutationDefaults = getDeleteVideosVideoIdPrivacyUsersUserIdMutationOptions<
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

export function getVideosVideoIdTagsQueryKey(params: Parameters<typeof client.videos>[0]) {
  return ['videos', '/videos/{video_id}/tags', params] as const
}

export function getVideosVideoIdTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videos>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.videos>[0],
  options?: Parameters<ReturnType<typeof client.videos>['tags']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.videos>['tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVideosVideoIdTagsQueryKey>
  >({
    queryKey: getVideosVideoIdTagsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .videos(params)
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVideosVideoIdTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videos>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['tags']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.videos>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videos>['tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVideosVideoIdTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.videos>['tags']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getVideosVideoIdTagsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutVideosVideoIdTagsMutationKey() {
  return ['videos', '/videos/{video_id}/tags', 'PUT'] as const
}

export function getPutVideosVideoIdTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['tags']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.videos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.videos>['tags']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.videos>['tags']['put']>[0]
      options?: Parameters<ReturnType<typeof client.videos>['tags']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVideosVideoIdTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.videos(params).tags.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutVideosVideoIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['tags']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.videos>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videos>['tags']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.videos>['tags']['put']>[0]
            options?: Parameters<ReturnType<typeof client.videos>['tags']['put']>[1]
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
    const mutationDefaults = getPutVideosVideoIdTagsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVideosVideoIdTagsWordQueryKey(
  params: Parameters<typeof client.videos>[0],
  params2: Parameters<ReturnType<typeof client.videos>['tags']>[0],
) {
  return ['videos', '/videos/{video_id}/tags/{word}', params, params2] as const
}

export function getVideosVideoIdTagsWordQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['tags']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.videos>[0],
  params2: Parameters<ReturnType<typeof client.videos>['tags']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.videos>['tags']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['tags']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVideosVideoIdTagsWordQueryKey>
  >({
    queryKey: getVideosVideoIdTagsWordQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .videos(params)
        .tags(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVideosVideoIdTagsWord<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['tags']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['tags']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.videos>[0],
  params2: () => Parameters<ReturnType<typeof client.videos>['tags']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['tags']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVideosVideoIdTagsWordQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.videos>['tags']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVideosVideoIdTagsWordQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutVideosVideoIdTagsWordMutationKey() {
  return ['videos', '/videos/{video_id}/tags/{word}', 'PUT'] as const
}

export function getPutVideosVideoIdTagsWordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['tags']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.videos>[0],
  params2: Parameters<ReturnType<typeof client.videos>['tags']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['tags']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.videos>['tags']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.videos>['tags']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVideosVideoIdTagsWordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.videos(params).tags(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutVideosVideoIdTagsWord<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['tags']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.videos>[0],
  params2: () => Parameters<ReturnType<typeof client.videos>['tags']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['tags']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.videos>['tags']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.videos>['tags']>['put']>[1]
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
    const mutationDefaults = getPutVideosVideoIdTagsWordMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteVideosVideoIdTagsWordMutationKey() {
  return ['videos', '/videos/{video_id}/tags/{word}', 'DELETE'] as const
}

export function getDeleteVideosVideoIdTagsWordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['tags']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.videos>[0],
  params2: Parameters<ReturnType<typeof client.videos>['tags']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['tags']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.videos>['tags']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.videos>['tags']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVideosVideoIdTagsWordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.videos(params).tags(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteVideosVideoIdTagsWord<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['tags']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.videos>[0],
  params2: () => Parameters<ReturnType<typeof client.videos>['tags']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['tags']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.videos>['tags']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.videos>['tags']>['delete']>[1]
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
    const mutationDefaults = getDeleteVideosVideoIdTagsWordMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVideosVideoIdTexttracksQueryKey(params: Parameters<typeof client.videos>[0]) {
  return ['videos', '/videos/{video_id}/texttracks', params] as const
}

export function getVideosVideoIdTexttracksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videos>['texttracks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['texttracks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.videos>[0],
  options?: Parameters<ReturnType<typeof client.videos>['texttracks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.videos>['texttracks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVideosVideoIdTexttracksQueryKey>
  >({
    queryKey: getVideosVideoIdTexttracksQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .videos(params)
        .texttracks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVideosVideoIdTexttracks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videos>['texttracks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['texttracks']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.videos>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videos>['texttracks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVideosVideoIdTexttracksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.videos>['texttracks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVideosVideoIdTexttracksQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostVideosVideoIdTexttracksMutationKey() {
  return ['videos', '/videos/{video_id}/texttracks', 'POST'] as const
}

export function getPostVideosVideoIdTexttracksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['texttracks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.videos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.videos>['texttracks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.videos>['texttracks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.videos>['texttracks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVideosVideoIdTexttracksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.videos(params).texttracks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVideosVideoIdTexttracks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['texttracks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.videos>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videos>['texttracks']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.videos>['texttracks']['post']>[0]
            options?: Parameters<ReturnType<typeof client.videos>['texttracks']['post']>[1]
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
    const mutationDefaults = getPostVideosVideoIdTexttracksMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVideosVideoIdTexttracksTexttrackIdQueryKey(
  params: Parameters<typeof client.videos>[0],
  params2: Parameters<ReturnType<typeof client.videos>['texttracks']>[0],
) {
  return ['videos', '/videos/{video_id}/texttracks/{texttrack_id}', params, params2] as const
}

export function getVideosVideoIdTexttracksTexttrackIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['texttracks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['texttracks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.videos>[0],
  params2: Parameters<ReturnType<typeof client.videos>['texttracks']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.videos>['texttracks']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['texttracks']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVideosVideoIdTexttracksTexttrackIdQueryKey>
  >({
    queryKey: getVideosVideoIdTexttracksTexttrackIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .videos(params)
        .texttracks(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVideosVideoIdTexttracksTexttrackId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['texttracks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['texttracks']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.videos>[0],
  params2: () => Parameters<ReturnType<typeof client.videos>['texttracks']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['texttracks']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVideosVideoIdTexttracksTexttrackIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.videos>['texttracks']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVideosVideoIdTexttracksTexttrackIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteVideosVideoIdTexttracksTexttrackIdMutationKey() {
  return ['videos', '/videos/{video_id}/texttracks/{texttrack_id}', 'DELETE'] as const
}

export function getDeleteVideosVideoIdTexttracksTexttrackIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.videos>['texttracks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.videos>[0],
  params2: Parameters<ReturnType<typeof client.videos>['texttracks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['texttracks']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.videos>['texttracks']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.videos>['texttracks']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVideosVideoIdTexttracksTexttrackIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.videos(params).texttracks(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteVideosVideoIdTexttracksTexttrackId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.videos>['texttracks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.videos>[0],
  params2: () => Parameters<ReturnType<typeof client.videos>['texttracks']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.videos>['texttracks']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.videos>['texttracks']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.videos>['texttracks']>['delete']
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
    const mutationDefaults = getDeleteVideosVideoIdTexttracksTexttrackIdMutationOptions<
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

export function getPatchVideosVideoIdTexttracksTexttrackIdMutationKey() {
  return ['videos', '/videos/{video_id}/texttracks/{texttrack_id}', 'PATCH'] as const
}

export function getPatchVideosVideoIdTexttracksTexttrackIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.videos>['texttracks']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.videos>[0],
  params2: Parameters<ReturnType<typeof client.videos>['texttracks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['texttracks']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.videos>['texttracks']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.videos>['texttracks']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchVideosVideoIdTexttracksTexttrackIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.videos(params).texttracks(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchVideosVideoIdTexttracksTexttrackId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.videos>['texttracks']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.videos>[0],
  params2: () => Parameters<ReturnType<typeof client.videos>['texttracks']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.videos>['texttracks']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.videos>['texttracks']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.videos>['texttracks']>['patch']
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
    const mutationDefaults = getPatchVideosVideoIdTexttracksTexttrackIdMutationOptions<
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

export function getPostVideosVideoIdTimelinethumbnailsMutationKey() {
  return ['videos', '/videos/{video_id}/timelinethumbnails', 'POST'] as const
}

export function getPostVideosVideoIdTimelinethumbnailsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['timelinethumbnails']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.videos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.videos>['timelinethumbnails']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.videos>['timelinethumbnails']['post']>[0]
      options?: Parameters<ReturnType<typeof client.videos>['timelinethumbnails']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVideosVideoIdTimelinethumbnailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.videos(params).timelinethumbnails.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVideosVideoIdTimelinethumbnails<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['timelinethumbnails']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.videos>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videos>['timelinethumbnails']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.videos>['timelinethumbnails']['post']>[0]
            options?: Parameters<ReturnType<typeof client.videos>['timelinethumbnails']['post']>[1]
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
    const mutationDefaults = getPostVideosVideoIdTimelinethumbnailsMutationOptions<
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

export function getVideosVideoIdTimelinethumbnailsThumbnailIdQueryKey(
  params: Parameters<typeof client.videos>[0],
  params2: Parameters<ReturnType<typeof client.videos>['timelinethumbnails']>[0],
) {
  return [
    'videos',
    '/videos/{video_id}/timelinethumbnails/{thumbnail_id}',
    params,
    params2,
  ] as const
}

export function getVideosVideoIdTimelinethumbnailsThumbnailIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['timelinethumbnails']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.videos>['timelinethumbnails']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.videos>[0],
  params2: Parameters<ReturnType<typeof client.videos>['timelinethumbnails']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.videos>['timelinethumbnails']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.videos>['timelinethumbnails']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVideosVideoIdTimelinethumbnailsThumbnailIdQueryKey>
  >({
    queryKey: getVideosVideoIdTimelinethumbnailsThumbnailIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .videos(params)
        .timelinethumbnails(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVideosVideoIdTimelinethumbnailsThumbnailId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['timelinethumbnails']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.videos>['timelinethumbnails']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.videos>[0],
  params2: () => Parameters<ReturnType<typeof client.videos>['timelinethumbnails']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.videos>['timelinethumbnails']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVideosVideoIdTimelinethumbnailsThumbnailIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.videos>['timelinethumbnails']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVideosVideoIdTimelinethumbnailsThumbnailIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostVideosVideoIdVersionsMutationKey() {
  return ['videos', '/videos/{video_id}/versions', 'POST'] as const
}

export function getPostVideosVideoIdVersionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.videos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.videos>['versions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.videos>['versions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.videos>['versions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVideosVideoIdVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.videos(params).versions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVideosVideoIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.videos>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videos>['versions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.videos>['versions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.videos>['versions']['post']>[1]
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
    const mutationDefaults = getPostVideosVideoIdVersionsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVideosVideoIdVideosQueryKey(
  params: Parameters<typeof client.videos>[0],
  options?: Parameters<ReturnType<typeof client.videos>['videos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['videos', '/videos/{video_id}/videos', params, keyArgs] as const
}

export function getVideosVideoIdVideosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videos>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['videos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.videos>[0],
  options?: Parameters<ReturnType<typeof client.videos>['videos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.videos>['videos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVideosVideoIdVideosQueryKey>
  >({
    queryKey: getVideosVideoIdVideosQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .videos(params)
        .videos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVideosVideoIdVideos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videos>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['videos']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.videos>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videos>['videos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVideosVideoIdVideosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.videos>['videos']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVideosVideoIdVideosQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
