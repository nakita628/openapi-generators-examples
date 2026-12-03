import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getGamesKey() {
  return ['games'] as const
}

export function getGamesV1configurationAchievementsAchievementIdQueryKey(
  params: Parameters<typeof client.games.v1configuration.achievements>[0],
) {
  return ['games', '/games/v1configuration/achievements/{achievementId}', params] as const
}

export function getGamesV1configurationAchievementsAchievementIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games.v1configuration.achievements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.games.v1configuration.achievements>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1configuration.achievements>[0],
  options?: Parameters<ReturnType<typeof client.games.v1configuration.achievements>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.games.v1configuration.achievements>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGamesV1configurationAchievementsAchievementIdQueryKey>
  >({
    queryKey: getGamesV1configurationAchievementsAchievementIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.games.v1configuration
        .achievements(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGamesV1configurationAchievementsAchievementId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games.v1configuration.achievements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.games.v1configuration.achievements>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.games.v1configuration.achievements>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.games.v1configuration.achievements>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGamesV1configurationAchievementsAchievementIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games.v1configuration.achievements>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGamesV1configurationAchievementsAchievementIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutGamesV1configurationAchievementsAchievementIdMutationKey() {
  return ['games', '/games/v1configuration/achievements/{achievementId}', 'PUT'] as const
}

export function getPutGamesV1configurationAchievementsAchievementIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.games.v1configuration.achievements>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.games.v1configuration.achievements>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.games.v1configuration.achievements>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.games.v1configuration.achievements>['put']>[0]
      options?: Parameters<ReturnType<typeof client.games.v1configuration.achievements>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGamesV1configurationAchievementsAchievementIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.games.v1configuration
        .achievements(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutGamesV1configurationAchievementsAchievementId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.games.v1configuration.achievements>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.games.v1configuration.achievements>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.games.v1configuration.achievements>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.games.v1configuration.achievements>['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.games.v1configuration.achievements>['put']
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
    const mutationDefaults = getPutGamesV1configurationAchievementsAchievementIdMutationOptions<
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

export function getDeleteGamesV1configurationAchievementsAchievementIdMutationKey() {
  return ['games', '/games/v1configuration/achievements/{achievementId}', 'DELETE'] as const
}

export function getDeleteGamesV1configurationAchievementsAchievementIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.games.v1configuration.achievements>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.games.v1configuration.achievements>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.games.v1configuration.achievements>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.games.v1configuration.achievements>['delete']>[0]
      options?: Parameters<
        ReturnType<typeof client.games.v1configuration.achievements>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGamesV1configurationAchievementsAchievementIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.games.v1configuration
        .achievements(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteGamesV1configurationAchievementsAchievementId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.games.v1configuration.achievements>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.games.v1configuration.achievements>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.games.v1configuration.achievements>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.games.v1configuration.achievements>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.games.v1configuration.achievements>['delete']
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
    const mutationDefaults = getDeleteGamesV1configurationAchievementsAchievementIdMutationOptions<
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

export function getGamesV1configurationApplicationsApplicationIdAchievementsQueryKey(
  params: Parameters<typeof client.games.v1configuration.applications>[0],
  options?: Parameters<
    ReturnType<typeof client.games.v1configuration.applications>['achievements']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'games',
    '/games/v1configuration/applications/{applicationId}/achievements',
    params,
    keyArgs,
  ] as const
}

export function getGamesV1configurationApplicationsApplicationIdAchievementsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.games.v1configuration.applications>['achievements']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.games.v1configuration.applications>['achievements']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1configuration.applications>[0],
  options?: Parameters<
    ReturnType<typeof client.games.v1configuration.applications>['achievements']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.games.v1configuration.applications>['achievements']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGamesV1configurationApplicationsApplicationIdAchievementsQueryKey>
  >({
    queryKey: getGamesV1configurationApplicationsApplicationIdAchievementsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.games.v1configuration
        .applications(params)
        .achievements.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGamesV1configurationApplicationsApplicationIdAchievements<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.games.v1configuration.applications>['achievements']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.games.v1configuration.applications>['achievements']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.games.v1configuration.applications>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.games.v1configuration.applications>['achievements']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGamesV1configurationApplicationsApplicationIdAchievementsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.games.v1configuration.applications>['achievements']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGamesV1configurationApplicationsApplicationIdAchievementsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostGamesV1configurationApplicationsApplicationIdAchievementsMutationKey() {
  return [
    'games',
    '/games/v1configuration/applications/{applicationId}/achievements',
    'POST',
  ] as const
}

export function getPostGamesV1configurationApplicationsApplicationIdAchievementsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.games.v1configuration.applications>['achievements']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.games.v1configuration.applications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.games.v1configuration.applications>['achievements']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.games.v1configuration.applications>['achievements']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.games.v1configuration.applications>['achievements']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGamesV1configurationApplicationsApplicationIdAchievementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.games.v1configuration
        .applications(params)
        .achievements.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGamesV1configurationApplicationsApplicationIdAchievements<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.games.v1configuration.applications>['achievements']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.games.v1configuration.applications>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.games.v1configuration.applications>['achievements']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.games.v1configuration.applications>['achievements']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.games.v1configuration.applications>['achievements']['post']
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
      getPostGamesV1configurationApplicationsApplicationIdAchievementsMutationOptions<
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

export function getGamesV1configurationApplicationsApplicationIdLeaderboardsQueryKey(
  params: Parameters<typeof client.games.v1configuration.applications>[0],
  options?: Parameters<
    ReturnType<typeof client.games.v1configuration.applications>['leaderboards']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'games',
    '/games/v1configuration/applications/{applicationId}/leaderboards',
    params,
    keyArgs,
  ] as const
}

export function getGamesV1configurationApplicationsApplicationIdLeaderboardsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.games.v1configuration.applications>['leaderboards']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.games.v1configuration.applications>['leaderboards']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1configuration.applications>[0],
  options?: Parameters<
    ReturnType<typeof client.games.v1configuration.applications>['leaderboards']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.games.v1configuration.applications>['leaderboards']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGamesV1configurationApplicationsApplicationIdLeaderboardsQueryKey>
  >({
    queryKey: getGamesV1configurationApplicationsApplicationIdLeaderboardsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.games.v1configuration
        .applications(params)
        .leaderboards.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGamesV1configurationApplicationsApplicationIdLeaderboards<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.games.v1configuration.applications>['leaderboards']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.games.v1configuration.applications>['leaderboards']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.games.v1configuration.applications>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.games.v1configuration.applications>['leaderboards']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGamesV1configurationApplicationsApplicationIdLeaderboardsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.games.v1configuration.applications>['leaderboards']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGamesV1configurationApplicationsApplicationIdLeaderboardsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostGamesV1configurationApplicationsApplicationIdLeaderboardsMutationKey() {
  return [
    'games',
    '/games/v1configuration/applications/{applicationId}/leaderboards',
    'POST',
  ] as const
}

export function getPostGamesV1configurationApplicationsApplicationIdLeaderboardsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.games.v1configuration.applications>['leaderboards']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.games.v1configuration.applications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.games.v1configuration.applications>['leaderboards']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.games.v1configuration.applications>['leaderboards']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.games.v1configuration.applications>['leaderboards']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGamesV1configurationApplicationsApplicationIdLeaderboardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.games.v1configuration
        .applications(params)
        .leaderboards.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGamesV1configurationApplicationsApplicationIdLeaderboards<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.games.v1configuration.applications>['leaderboards']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.games.v1configuration.applications>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.games.v1configuration.applications>['leaderboards']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.games.v1configuration.applications>['leaderboards']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.games.v1configuration.applications>['leaderboards']['post']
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
      getPostGamesV1configurationApplicationsApplicationIdLeaderboardsMutationOptions<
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

export function getGamesV1configurationLeaderboardsLeaderboardIdQueryKey(
  params: Parameters<typeof client.games.v1configuration.leaderboards>[0],
) {
  return ['games', '/games/v1configuration/leaderboards/{leaderboardId}', params] as const
}

export function getGamesV1configurationLeaderboardsLeaderboardIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games.v1configuration.leaderboards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.games.v1configuration.leaderboards>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1configuration.leaderboards>[0],
  options?: Parameters<ReturnType<typeof client.games.v1configuration.leaderboards>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.games.v1configuration.leaderboards>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGamesV1configurationLeaderboardsLeaderboardIdQueryKey>
  >({
    queryKey: getGamesV1configurationLeaderboardsLeaderboardIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.games.v1configuration
        .leaderboards(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGamesV1configurationLeaderboardsLeaderboardId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games.v1configuration.leaderboards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.games.v1configuration.leaderboards>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.games.v1configuration.leaderboards>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.games.v1configuration.leaderboards>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGamesV1configurationLeaderboardsLeaderboardIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games.v1configuration.leaderboards>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGamesV1configurationLeaderboardsLeaderboardIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutGamesV1configurationLeaderboardsLeaderboardIdMutationKey() {
  return ['games', '/games/v1configuration/leaderboards/{leaderboardId}', 'PUT'] as const
}

export function getPutGamesV1configurationLeaderboardsLeaderboardIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.games.v1configuration.leaderboards>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.games.v1configuration.leaderboards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.games.v1configuration.leaderboards>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.games.v1configuration.leaderboards>['put']>[0]
      options?: Parameters<ReturnType<typeof client.games.v1configuration.leaderboards>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGamesV1configurationLeaderboardsLeaderboardIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.games.v1configuration
        .leaderboards(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutGamesV1configurationLeaderboardsLeaderboardId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.games.v1configuration.leaderboards>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.games.v1configuration.leaderboards>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.games.v1configuration.leaderboards>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.games.v1configuration.leaderboards>['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.games.v1configuration.leaderboards>['put']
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
    const mutationDefaults = getPutGamesV1configurationLeaderboardsLeaderboardIdMutationOptions<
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

export function getDeleteGamesV1configurationLeaderboardsLeaderboardIdMutationKey() {
  return ['games', '/games/v1configuration/leaderboards/{leaderboardId}', 'DELETE'] as const
}

export function getDeleteGamesV1configurationLeaderboardsLeaderboardIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.games.v1configuration.leaderboards>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.games.v1configuration.leaderboards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.games.v1configuration.leaderboards>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.games.v1configuration.leaderboards>['delete']>[0]
      options?: Parameters<
        ReturnType<typeof client.games.v1configuration.leaderboards>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGamesV1configurationLeaderboardsLeaderboardIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.games.v1configuration
        .leaderboards(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteGamesV1configurationLeaderboardsLeaderboardId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.games.v1configuration.leaderboards>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.games.v1configuration.leaderboards>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.games.v1configuration.leaderboards>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.games.v1configuration.leaderboards>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.games.v1configuration.leaderboards>['delete']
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
    const mutationDefaults = getDeleteGamesV1configurationLeaderboardsLeaderboardIdMutationOptions<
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
