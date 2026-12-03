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

export function getGamesKey() {
  return ['games'] as const
}

export function getGamesV1configurationAchievementsAchievementIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1configuration.achievements>[0]>,
) {
  return ['games', '/games/v1configuration/achievements/{achievementId}', toValue(params)] as const
}

export function getGamesV1configurationAchievementsAchievementIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1configuration.achievements>[0]>,
  options?: Parameters<ReturnType<typeof client.games.v1configuration.achievements>['get']>[0],
) {
  return {
    queryKey: computed(() => getGamesV1configurationAchievementsAchievementIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.games.v1configuration
        .achievements(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGamesV1configurationAchievementsAchievementId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1configuration.achievements>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.games.v1configuration.achievements>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.games.v1configuration.achievements>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGamesV1configurationAchievementsAchievementIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games.v1configuration.achievements>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGamesV1configurationAchievementsAchievementIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.games.v1configuration
          .achievements(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.games.v1configuration.achievements>[0]>) {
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
        .achievements(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGamesV1configurationAchievementsAchievementId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.games.v1configuration.achievements>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1configuration.achievements>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutGamesV1configurationAchievementsAchievementIdMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<typeof client.games.v1configuration.achievements>[0]>) {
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
        .achievements(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGamesV1configurationAchievementsAchievementId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.games.v1configuration.achievements>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1configuration.achievements>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteGamesV1configurationAchievementsAchievementIdMutationOptions<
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

export function getGamesV1configurationApplicationsApplicationIdAchievementsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1configuration.applications>[0]>,
  options?: Parameters<
    ReturnType<typeof client.games.v1configuration.applications>['achievements']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'games',
    '/games/v1configuration/applications/{applicationId}/achievements',
    toValue(params),
    keyArgs,
  ] as const
}

export function getGamesV1configurationApplicationsApplicationIdAchievementsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1configuration.applications>[0]>,
  options?: Parameters<
    ReturnType<typeof client.games.v1configuration.applications>['achievements']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGamesV1configurationApplicationsApplicationIdAchievementsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.games.v1configuration
        .applications(toValue(params))
        .achievements.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGamesV1configurationApplicationsApplicationIdAchievements<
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
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1configuration.applications>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.games.v1configuration.applications>['achievements']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGamesV1configurationApplicationsApplicationIdAchievementsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.games.v1configuration.applications>['achievements']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGamesV1configurationApplicationsApplicationIdAchievementsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.games.v1configuration
          .applications(toValue(params))
          .achievements.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.games.v1configuration.applications>[0]>) {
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
        .applications(toValue(params))
        .achievements.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGamesV1configurationApplicationsApplicationIdAchievements<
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
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1configuration.applications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostGamesV1configurationApplicationsApplicationIdAchievementsMutationOptions<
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

export function getGamesV1configurationApplicationsApplicationIdLeaderboardsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1configuration.applications>[0]>,
  options?: Parameters<
    ReturnType<typeof client.games.v1configuration.applications>['leaderboards']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'games',
    '/games/v1configuration/applications/{applicationId}/leaderboards',
    toValue(params),
    keyArgs,
  ] as const
}

export function getGamesV1configurationApplicationsApplicationIdLeaderboardsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1configuration.applications>[0]>,
  options?: Parameters<
    ReturnType<typeof client.games.v1configuration.applications>['leaderboards']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGamesV1configurationApplicationsApplicationIdLeaderboardsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.games.v1configuration
        .applications(toValue(params))
        .leaderboards.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGamesV1configurationApplicationsApplicationIdLeaderboards<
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
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1configuration.applications>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.games.v1configuration.applications>['leaderboards']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGamesV1configurationApplicationsApplicationIdLeaderboardsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.games.v1configuration.applications>['leaderboards']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGamesV1configurationApplicationsApplicationIdLeaderboardsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.games.v1configuration
          .applications(toValue(params))
          .leaderboards.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.games.v1configuration.applications>[0]>) {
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
        .applications(toValue(params))
        .leaderboards.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGamesV1configurationApplicationsApplicationIdLeaderboards<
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
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1configuration.applications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostGamesV1configurationApplicationsApplicationIdLeaderboardsMutationOptions<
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

export function getGamesV1configurationLeaderboardsLeaderboardIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1configuration.leaderboards>[0]>,
) {
  return ['games', '/games/v1configuration/leaderboards/{leaderboardId}', toValue(params)] as const
}

export function getGamesV1configurationLeaderboardsLeaderboardIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1configuration.leaderboards>[0]>,
  options?: Parameters<ReturnType<typeof client.games.v1configuration.leaderboards>['get']>[0],
) {
  return {
    queryKey: computed(() => getGamesV1configurationLeaderboardsLeaderboardIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.games.v1configuration
        .leaderboards(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGamesV1configurationLeaderboardsLeaderboardId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1configuration.leaderboards>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.games.v1configuration.leaderboards>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.games.v1configuration.leaderboards>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGamesV1configurationLeaderboardsLeaderboardIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games.v1configuration.leaderboards>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGamesV1configurationLeaderboardsLeaderboardIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.games.v1configuration
          .leaderboards(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.games.v1configuration.leaderboards>[0]>) {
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
        .leaderboards(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGamesV1configurationLeaderboardsLeaderboardId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.games.v1configuration.leaderboards>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1configuration.leaderboards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutGamesV1configurationLeaderboardsLeaderboardIdMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<typeof client.games.v1configuration.leaderboards>[0]>) {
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
        .leaderboards(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGamesV1configurationLeaderboardsLeaderboardId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.games.v1configuration.leaderboards>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1configuration.leaderboards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteGamesV1configurationLeaderboardsLeaderboardIdMutationOptions<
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
