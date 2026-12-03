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

export function getGamesV1AchievementsQueryKey(
  options?: Parameters<typeof client.games.v1.achievements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/v1/achievements', keyArgs] as const
}

export function getGamesV1AchievementsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.games.v1.achievements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.v1.achievements.get>>['error'], null>,
>(options?: Parameters<typeof client.games.v1.achievements.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.games.v1.achievements.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGamesV1AchievementsQueryKey>
  >({
    queryKey: getGamesV1AchievementsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.games.v1.achievements.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGamesV1Achievements<
  TData = Extract<
    Awaited<ReturnType<typeof client.games.v1.achievements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.v1.achievements.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.games.v1.achievements.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGamesV1AchievementsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.games.v1.achievements.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGamesV1AchievementsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostGamesV1AchievementsUpdateMultipleMutationKey() {
  return ['games', '/games/v1/achievements/updateMultiple', 'POST'] as const
}

export function getPostGamesV1AchievementsUpdateMultipleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.games.v1.achievements.updateMultiple.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.games.v1.achievements.updateMultiple.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.games.v1.achievements.updateMultiple.post>[0]
      options?: Parameters<typeof client.games.v1.achievements.updateMultiple.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGamesV1AchievementsUpdateMultipleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.games.v1.achievements.updateMultiple.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGamesV1AchievementsUpdateMultiple<
  TError = Exclude<
    Awaited<ReturnType<typeof client.games.v1.achievements.updateMultiple.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.games.v1.achievements.updateMultiple.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.games.v1.achievements.updateMultiple.post>[0]
            options?: Parameters<typeof client.games.v1.achievements.updateMultiple.post>[1]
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
    const mutationDefaults = getPostGamesV1AchievementsUpdateMultipleMutationOptions<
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

export function getPostGamesV1AchievementsAchievementIdIncrementMutationKey() {
  return ['games', '/games/v1/achievements/{achievementId}/increment', 'POST'] as const
}

export function getPostGamesV1AchievementsAchievementIdIncrementMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.games.v1.achievements>['increment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.games.v1.achievements>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.games.v1.achievements>['increment']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.games.v1.achievements>['increment']['post']>[0]
      options: Parameters<ReturnType<typeof client.games.v1.achievements>['increment']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGamesV1AchievementsAchievementIdIncrementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.games.v1
        .achievements(params)
        .increment.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGamesV1AchievementsAchievementIdIncrement<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.games.v1.achievements>['increment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.games.v1.achievements>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.games.v1.achievements>['increment']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.games.v1.achievements>['increment']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.games.v1.achievements>['increment']['post']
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
    const mutationDefaults = getPostGamesV1AchievementsAchievementIdIncrementMutationOptions<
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

export function getPostGamesV1AchievementsAchievementIdRevealMutationKey() {
  return ['games', '/games/v1/achievements/{achievementId}/reveal', 'POST'] as const
}

export function getPostGamesV1AchievementsAchievementIdRevealMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.achievements>['reveal']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.games.v1.achievements>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.games.v1.achievements>['reveal']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.games.v1.achievements>['reveal']['post']>[0]
      options?: Parameters<ReturnType<typeof client.games.v1.achievements>['reveal']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGamesV1AchievementsAchievementIdRevealMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.games.v1.achievements(params).reveal.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGamesV1AchievementsAchievementIdReveal<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.achievements>['reveal']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.games.v1.achievements>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games.v1.achievements>['reveal']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.games.v1.achievements>['reveal']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.games.v1.achievements>['reveal']['post']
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
    const mutationDefaults = getPostGamesV1AchievementsAchievementIdRevealMutationOptions<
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

export function getPostGamesV1AchievementsAchievementIdSetStepsAtLeastMutationKey() {
  return ['games', '/games/v1/achievements/{achievementId}/setStepsAtLeast', 'POST'] as const
}

export function getPostGamesV1AchievementsAchievementIdSetStepsAtLeastMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.games.v1.achievements>['setStepsAtLeast']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.games.v1.achievements>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.games.v1.achievements>['setStepsAtLeast']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.games.v1.achievements>['setStepsAtLeast']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.games.v1.achievements>['setStepsAtLeast']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGamesV1AchievementsAchievementIdSetStepsAtLeastMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.games.v1
        .achievements(params)
        .setStepsAtLeast.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGamesV1AchievementsAchievementIdSetStepsAtLeast<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.games.v1.achievements>['setStepsAtLeast']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.games.v1.achievements>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.games.v1.achievements>['setStepsAtLeast']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.games.v1.achievements>['setStepsAtLeast']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.games.v1.achievements>['setStepsAtLeast']['post']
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
    const mutationDefaults = getPostGamesV1AchievementsAchievementIdSetStepsAtLeastMutationOptions<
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

export function getPostGamesV1AchievementsAchievementIdUnlockMutationKey() {
  return ['games', '/games/v1/achievements/{achievementId}/unlock', 'POST'] as const
}

export function getPostGamesV1AchievementsAchievementIdUnlockMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.achievements>['unlock']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.games.v1.achievements>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.games.v1.achievements>['unlock']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.games.v1.achievements>['unlock']['post']>[0]
      options?: Parameters<ReturnType<typeof client.games.v1.achievements>['unlock']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGamesV1AchievementsAchievementIdUnlockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.games.v1.achievements(params).unlock.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGamesV1AchievementsAchievementIdUnlock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.achievements>['unlock']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.games.v1.achievements>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games.v1.achievements>['unlock']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.games.v1.achievements>['unlock']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.games.v1.achievements>['unlock']['post']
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
    const mutationDefaults = getPostGamesV1AchievementsAchievementIdUnlockMutationOptions<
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

export function getPostGamesV1ApplicationsGetEndPointMutationKey() {
  return ['games', '/games/v1/applications/getEndPoint', 'POST'] as const
}

export function getPostGamesV1ApplicationsGetEndPointMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.games.v1.applications.getEndPoint.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.games.v1.applications.getEndPoint.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.games.v1.applications.getEndPoint.post>[0]
      options?: Parameters<typeof client.games.v1.applications.getEndPoint.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGamesV1ApplicationsGetEndPointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.games.v1.applications.getEndPoint.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGamesV1ApplicationsGetEndPoint<
  TError = Exclude<
    Awaited<ReturnType<typeof client.games.v1.applications.getEndPoint.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.games.v1.applications.getEndPoint.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.games.v1.applications.getEndPoint.post>[0]
            options?: Parameters<typeof client.games.v1.applications.getEndPoint.post>[1]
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
    const mutationDefaults = getPostGamesV1ApplicationsGetEndPointMutationOptions<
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

export function getPostGamesV1ApplicationsPlayedMutationKey() {
  return ['games', '/games/v1/applications/played', 'POST'] as const
}

export function getPostGamesV1ApplicationsPlayedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.games.v1.applications.played.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.games.v1.applications.played.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.games.v1.applications.played.post>[0]
      options?: Parameters<typeof client.games.v1.applications.played.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGamesV1ApplicationsPlayedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.games.v1.applications.played.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGamesV1ApplicationsPlayed<
  TError = Exclude<
    Awaited<ReturnType<typeof client.games.v1.applications.played.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.games.v1.applications.played.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.games.v1.applications.played.post>[0]
            options?: Parameters<typeof client.games.v1.applications.played.post>[1]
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
    const mutationDefaults = getPostGamesV1ApplicationsPlayedMutationOptions<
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

export function getGamesV1ApplicationsApplicationIdQueryKey(
  params: Parameters<typeof client.games.v1.applications>[0],
  options?: Parameters<ReturnType<typeof client.games.v1.applications>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/v1/applications/{applicationId}', params, keyArgs] as const
}

export function getGamesV1ApplicationsApplicationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.applications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.applications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1.applications>[0],
  options?: Parameters<ReturnType<typeof client.games.v1.applications>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.games.v1.applications>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGamesV1ApplicationsApplicationIdQueryKey>
  >({
    queryKey: getGamesV1ApplicationsApplicationIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.games.v1
        .applications(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGamesV1ApplicationsApplicationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.applications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.applications>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.games.v1.applications>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games.v1.applications>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGamesV1ApplicationsApplicationIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games.v1.applications>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGamesV1ApplicationsApplicationIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getGamesV1ApplicationsApplicationIdVerifyQueryKey(
  params: Parameters<typeof client.games.v1.applications>[0],
) {
  return ['games', '/games/v1/applications/{applicationId}/verify', params] as const
}

export function getGamesV1ApplicationsApplicationIdVerifyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.applications>['verify']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.applications>['verify']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1.applications>[0],
  options?: Parameters<ReturnType<typeof client.games.v1.applications>['verify']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.games.v1.applications>['verify']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGamesV1ApplicationsApplicationIdVerifyQueryKey>
  >({
    queryKey: getGamesV1ApplicationsApplicationIdVerifyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.games.v1
        .applications(params)
        .verify.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGamesV1ApplicationsApplicationIdVerify<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.applications>['verify']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.applications>['verify']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.games.v1.applications>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games.v1.applications>['verify']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGamesV1ApplicationsApplicationIdVerifyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games.v1.applications>['verify']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGamesV1ApplicationsApplicationIdVerifyQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getGamesV1EventDefinitionsQueryKey(
  options?: Parameters<typeof client.games.v1.eventDefinitions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/v1/eventDefinitions', keyArgs] as const
}

export function getGamesV1EventDefinitionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.games.v1.eventDefinitions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.v1.eventDefinitions.get>>['error'], null>,
>(options?: Parameters<typeof client.games.v1.eventDefinitions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.games.v1.eventDefinitions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGamesV1EventDefinitionsQueryKey>
  >({
    queryKey: getGamesV1EventDefinitionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.games.v1.eventDefinitions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGamesV1EventDefinitions<
  TData = Extract<
    Awaited<ReturnType<typeof client.games.v1.eventDefinitions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.v1.eventDefinitions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.games.v1.eventDefinitions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGamesV1EventDefinitionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.games.v1.eventDefinitions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGamesV1EventDefinitionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGamesV1EventsQueryKey(
  options?: Parameters<typeof client.games.v1.events.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/v1/events', keyArgs] as const
}

export function getGamesV1EventsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.games.v1.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.v1.events.get>>['error'], null>,
>(options?: Parameters<typeof client.games.v1.events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.games.v1.events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGamesV1EventsQueryKey>
  >({
    queryKey: getGamesV1EventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.games.v1.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGamesV1Events<
  TData = Extract<Awaited<ReturnType<typeof client.games.v1.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.v1.events.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.games.v1.events.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGamesV1EventsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.games.v1.events.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGamesV1EventsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostGamesV1EventsMutationKey() {
  return ['games', '/games/v1/events', 'POST'] as const
}

export function getPostGamesV1EventsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.games.v1.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.games.v1.events.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.games.v1.events.post>[0]
      options?: Parameters<typeof client.games.v1.events.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGamesV1EventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.games.v1.events.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGamesV1Events<
  TError = Exclude<Awaited<ReturnType<typeof client.games.v1.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.games.v1.events.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.games.v1.events.post>[0]
            options?: Parameters<typeof client.games.v1.events.post>[1]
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
    const mutationDefaults = getPostGamesV1EventsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGamesV1LeaderboardsQueryKey(
  options?: Parameters<typeof client.games.v1.leaderboards.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/v1/leaderboards', keyArgs] as const
}

export function getGamesV1LeaderboardsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.games.v1.leaderboards.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.v1.leaderboards.get>>['error'], null>,
>(options?: Parameters<typeof client.games.v1.leaderboards.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.games.v1.leaderboards.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGamesV1LeaderboardsQueryKey>
  >({
    queryKey: getGamesV1LeaderboardsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.games.v1.leaderboards.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGamesV1Leaderboards<
  TData = Extract<
    Awaited<ReturnType<typeof client.games.v1.leaderboards.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.v1.leaderboards.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.games.v1.leaderboards.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGamesV1LeaderboardsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.games.v1.leaderboards.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGamesV1LeaderboardsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostGamesV1LeaderboardsScoresMutationKey() {
  return ['games', '/games/v1/leaderboards/scores', 'POST'] as const
}

export function getPostGamesV1LeaderboardsScoresMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.games.v1.leaderboards.scores.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.games.v1.leaderboards.scores.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.games.v1.leaderboards.scores.post>[0]
      options?: Parameters<typeof client.games.v1.leaderboards.scores.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGamesV1LeaderboardsScoresMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.games.v1.leaderboards.scores.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGamesV1LeaderboardsScores<
  TError = Exclude<
    Awaited<ReturnType<typeof client.games.v1.leaderboards.scores.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.games.v1.leaderboards.scores.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.games.v1.leaderboards.scores.post>[0]
            options?: Parameters<typeof client.games.v1.leaderboards.scores.post>[1]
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
    const mutationDefaults = getPostGamesV1LeaderboardsScoresMutationOptions<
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

export function getGamesV1LeaderboardsLeaderboardIdQueryKey(
  params: Parameters<typeof client.games.v1.leaderboards>[0],
  options?: Parameters<ReturnType<typeof client.games.v1.leaderboards>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/v1/leaderboards/{leaderboardId}', params, keyArgs] as const
}

export function getGamesV1LeaderboardsLeaderboardIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.leaderboards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.leaderboards>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1.leaderboards>[0],
  options?: Parameters<ReturnType<typeof client.games.v1.leaderboards>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.games.v1.leaderboards>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGamesV1LeaderboardsLeaderboardIdQueryKey>
  >({
    queryKey: getGamesV1LeaderboardsLeaderboardIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.games.v1
        .leaderboards(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGamesV1LeaderboardsLeaderboardId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.leaderboards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.leaderboards>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.games.v1.leaderboards>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games.v1.leaderboards>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGamesV1LeaderboardsLeaderboardIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games.v1.leaderboards>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGamesV1LeaderboardsLeaderboardIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostGamesV1LeaderboardsLeaderboardIdScoresMutationKey() {
  return ['games', '/games/v1/leaderboards/{leaderboardId}/scores', 'POST'] as const
}

export function getPostGamesV1LeaderboardsLeaderboardIdScoresMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.leaderboards>['scores']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.games.v1.leaderboards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.games.v1.leaderboards>['scores']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.games.v1.leaderboards>['scores']['post']>[0]
      options: Parameters<ReturnType<typeof client.games.v1.leaderboards>['scores']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGamesV1LeaderboardsLeaderboardIdScoresMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.games.v1.leaderboards(params).scores.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGamesV1LeaderboardsLeaderboardIdScores<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.leaderboards>['scores']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.games.v1.leaderboards>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games.v1.leaderboards>['scores']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.games.v1.leaderboards>['scores']['post']>[0]
            options: Parameters<
              ReturnType<typeof client.games.v1.leaderboards>['scores']['post']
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
    const mutationDefaults = getPostGamesV1LeaderboardsLeaderboardIdScoresMutationOptions<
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

export function getGamesV1LeaderboardsLeaderboardIdScoresCollectionQueryKey(
  params: Parameters<typeof client.games.v1.leaderboards>[0],
  params2: Parameters<ReturnType<typeof client.games.v1.leaderboards>['scores']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.games.v1.leaderboards>['scores']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'games',
    '/games/v1/leaderboards/{leaderboardId}/scores/{collection}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getGamesV1LeaderboardsLeaderboardIdScoresCollectionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.games.v1.leaderboards>['scores']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.games.v1.leaderboards>['scores']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1.leaderboards>[0],
  params2: Parameters<ReturnType<typeof client.games.v1.leaderboards>['scores']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.games.v1.leaderboards>['scores']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.games.v1.leaderboards>['scores']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGamesV1LeaderboardsLeaderboardIdScoresCollectionQueryKey>
  >({
    queryKey: getGamesV1LeaderboardsLeaderboardIdScoresCollectionQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.games.v1
        .leaderboards(params)
        .scores(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGamesV1LeaderboardsLeaderboardIdScoresCollection<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.games.v1.leaderboards>['scores']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.games.v1.leaderboards>['scores']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.games.v1.leaderboards>[0],
  params2: () => Parameters<ReturnType<typeof client.games.v1.leaderboards>['scores']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.games.v1.leaderboards>['scores']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGamesV1LeaderboardsLeaderboardIdScoresCollectionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.games.v1.leaderboards>['scores']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getGamesV1LeaderboardsLeaderboardIdScoresCollectionQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getGamesV1LeaderboardsLeaderboardIdWindowCollectionQueryKey(
  params: Parameters<typeof client.games.v1.leaderboards>[0],
  params2: Parameters<ReturnType<typeof client.games.v1.leaderboards>['window']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.games.v1.leaderboards>['window']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'games',
    '/games/v1/leaderboards/{leaderboardId}/window/{collection}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getGamesV1LeaderboardsLeaderboardIdWindowCollectionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.games.v1.leaderboards>['window']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.games.v1.leaderboards>['window']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1.leaderboards>[0],
  params2: Parameters<ReturnType<typeof client.games.v1.leaderboards>['window']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.games.v1.leaderboards>['window']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.games.v1.leaderboards>['window']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGamesV1LeaderboardsLeaderboardIdWindowCollectionQueryKey>
  >({
    queryKey: getGamesV1LeaderboardsLeaderboardIdWindowCollectionQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.games.v1
        .leaderboards(params)
        .window(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGamesV1LeaderboardsLeaderboardIdWindowCollection<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.games.v1.leaderboards>['window']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.games.v1.leaderboards>['window']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.games.v1.leaderboards>[0],
  params2: () => Parameters<ReturnType<typeof client.games.v1.leaderboards>['window']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.games.v1.leaderboards>['window']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGamesV1LeaderboardsLeaderboardIdWindowCollectionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.games.v1.leaderboards>['window']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getGamesV1LeaderboardsLeaderboardIdWindowCollectionQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getGamesV1MetagameConfigQueryKey() {
  return ['games', '/games/v1/metagameConfig'] as const
}

export function getGamesV1MetagameConfigQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.games.v1.metagameConfig.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.v1.metagameConfig.get>>['error'], null>,
>(options?: Parameters<typeof client.games.v1.metagameConfig.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.games.v1.metagameConfig.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGamesV1MetagameConfigQueryKey>
  >({
    queryKey: getGamesV1MetagameConfigQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.games.v1.metagameConfig.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGamesV1MetagameConfig<
  TData = Extract<
    Awaited<ReturnType<typeof client.games.v1.metagameConfig.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.v1.metagameConfig.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.games.v1.metagameConfig.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGamesV1MetagameConfigQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.games.v1.metagameConfig.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGamesV1MetagameConfigQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGamesV1PlayersMeMultipleApplicationPlayerIdsQueryKey(
  options?: Parameters<typeof client.games.v1.players.me.multipleApplicationPlayerIds.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/v1/players/me/multipleApplicationPlayerIds', keyArgs] as const
}

export function getGamesV1PlayersMeMultipleApplicationPlayerIdsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.games.v1.players.me.multipleApplicationPlayerIds.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.games.v1.players.me.multipleApplicationPlayerIds.get>
    >['error'],
    null
  >,
>(options?: Parameters<typeof client.games.v1.players.me.multipleApplicationPlayerIds.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.games.v1.players.me.multipleApplicationPlayerIds.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGamesV1PlayersMeMultipleApplicationPlayerIdsQueryKey>
  >({
    queryKey: getGamesV1PlayersMeMultipleApplicationPlayerIdsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.games.v1.players.me.multipleApplicationPlayerIds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGamesV1PlayersMeMultipleApplicationPlayerIds<
  TData = Extract<
    Awaited<ReturnType<typeof client.games.v1.players.me.multipleApplicationPlayerIds.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.games.v1.players.me.multipleApplicationPlayerIds.get>
    >['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.games.v1.players.me.multipleApplicationPlayerIds.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGamesV1PlayersMeMultipleApplicationPlayerIdsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.games.v1.players.me.multipleApplicationPlayerIds.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGamesV1PlayersMeMultipleApplicationPlayerIdsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getGamesV1PlayersMePlayersCollectionQueryKey(
  params: Parameters<typeof client.games.v1.players.me.players>[0],
  options?: Parameters<ReturnType<typeof client.games.v1.players.me.players>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/v1/players/me/players/{collection}', params, keyArgs] as const
}

export function getGamesV1PlayersMePlayersCollectionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.players.me.players>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.players.me.players>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1.players.me.players>[0],
  options?: Parameters<ReturnType<typeof client.games.v1.players.me.players>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.games.v1.players.me.players>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGamesV1PlayersMePlayersCollectionQueryKey>
  >({
    queryKey: getGamesV1PlayersMePlayersCollectionQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.games.v1.players.me
        .players(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGamesV1PlayersMePlayersCollection<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.players.me.players>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.players.me.players>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.games.v1.players.me.players>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games.v1.players.me.players>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGamesV1PlayersMePlayersCollectionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games.v1.players.me.players>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGamesV1PlayersMePlayersCollectionQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getGamesV1PlayersMeScopedIdsQueryKey() {
  return ['games', '/games/v1/players/me/scopedIds'] as const
}

export function getGamesV1PlayersMeScopedIdsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.games.v1.players.me.scopedIds.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.games.v1.players.me.scopedIds.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.games.v1.players.me.scopedIds.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.games.v1.players.me.scopedIds.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGamesV1PlayersMeScopedIdsQueryKey>
  >({
    queryKey: getGamesV1PlayersMeScopedIdsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.games.v1.players.me.scopedIds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGamesV1PlayersMeScopedIds<
  TData = Extract<
    Awaited<ReturnType<typeof client.games.v1.players.me.scopedIds.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.games.v1.players.me.scopedIds.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.games.v1.players.me.scopedIds.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGamesV1PlayersMeScopedIdsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.games.v1.players.me.scopedIds.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGamesV1PlayersMeScopedIdsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGamesV1PlayersPlayerIdQueryKey(
  params: Parameters<typeof client.games.v1.players>[0],
  options?: Parameters<ReturnType<typeof client.games.v1.players>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/v1/players/{playerId}', params, keyArgs] as const
}

export function getGamesV1PlayersPlayerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1.players>[0],
  options?: Parameters<ReturnType<typeof client.games.v1.players>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGamesV1PlayersPlayerIdQueryKey>
  >({
    queryKey: getGamesV1PlayersPlayerIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.games.v1
        .players(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGamesV1PlayersPlayerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.games.v1.players>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGamesV1PlayersPlayerIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games.v1.players>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGamesV1PlayersPlayerIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getGamesV1PlayersPlayerIdAchievementsQueryKey(
  params: Parameters<typeof client.games.v1.players>[0],
  options?: Parameters<ReturnType<typeof client.games.v1.players>['achievements']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/v1/players/{playerId}/achievements', params, keyArgs] as const
}

export function getGamesV1PlayersPlayerIdAchievementsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['achievements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['achievements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1.players>[0],
  options?: Parameters<ReturnType<typeof client.games.v1.players>['achievements']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['achievements']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGamesV1PlayersPlayerIdAchievementsQueryKey>
  >({
    queryKey: getGamesV1PlayersPlayerIdAchievementsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.games.v1
        .players(params)
        .achievements.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGamesV1PlayersPlayerIdAchievements<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['achievements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['achievements']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.games.v1.players>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['achievements']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGamesV1PlayersPlayerIdAchievementsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games.v1.players>['achievements']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGamesV1PlayersPlayerIdAchievementsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getGamesV1PlayersPlayerIdCategoriesCollectionQueryKey(
  params: Parameters<typeof client.games.v1.players>[0],
  params2: Parameters<ReturnType<typeof client.games.v1.players>['categories']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.games.v1.players>['categories']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'games',
    '/games/v1/players/{playerId}/categories/{collection}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getGamesV1PlayersPlayerIdCategoriesCollectionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.games.v1.players>['categories']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.games.v1.players>['categories']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1.players>[0],
  params2: Parameters<ReturnType<typeof client.games.v1.players>['categories']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.games.v1.players>['categories']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.games.v1.players>['categories']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGamesV1PlayersPlayerIdCategoriesCollectionQueryKey>
  >({
    queryKey: getGamesV1PlayersPlayerIdCategoriesCollectionQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.games.v1
        .players(params)
        .categories(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGamesV1PlayersPlayerIdCategoriesCollection<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.games.v1.players>['categories']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.games.v1.players>['categories']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.games.v1.players>[0],
  params2: () => Parameters<ReturnType<typeof client.games.v1.players>['categories']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.games.v1.players>['categories']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGamesV1PlayersPlayerIdCategoriesCollectionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.games.v1.players>['categories']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGamesV1PlayersPlayerIdCategoriesCollectionQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getGamesV1PlayersPlayerIdLeaderboardsLeaderboardIdScoresTimeSpanQueryKey(
  params: Parameters<typeof client.games.v1.players>[0],
  params2: Parameters<ReturnType<typeof client.games.v1.players>['leaderboards']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.games.v1.players>['leaderboards']>['scores']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.games.v1.players>['leaderboards']>['scores']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'games',
    '/games/v1/players/{playerId}/leaderboards/{leaderboardId}/scores/{timeSpan}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getGamesV1PlayersPlayerIdLeaderboardsLeaderboardIdScoresTimeSpanQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.games.v1.players>['leaderboards']>['scores']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.games.v1.players>['leaderboards']>['scores']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1.players>[0],
  params2: Parameters<ReturnType<typeof client.games.v1.players>['leaderboards']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.games.v1.players>['leaderboards']>['scores']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.games.v1.players>['leaderboards']>['scores']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.games.v1.players>['leaderboards']>['scores']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGamesV1PlayersPlayerIdLeaderboardsLeaderboardIdScoresTimeSpanQueryKey>
  >({
    queryKey: getGamesV1PlayersPlayerIdLeaderboardsLeaderboardIdScoresTimeSpanQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.games.v1
        .players(params)
        .leaderboards(params2)
        .scores(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGamesV1PlayersPlayerIdLeaderboardsLeaderboardIdScoresTimeSpan<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.games.v1.players>['leaderboards']>['scores']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.games.v1.players>['leaderboards']>['scores']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.games.v1.players>[0],
  params2: () => Parameters<ReturnType<typeof client.games.v1.players>['leaderboards']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.games.v1.players>['leaderboards']>['scores']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.games.v1.players>['leaderboards']>['scores']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getGamesV1PlayersPlayerIdLeaderboardsLeaderboardIdScoresTimeSpanQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.games.v1.players>['leaderboards']>['scores']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGamesV1PlayersPlayerIdLeaderboardsLeaderboardIdScoresTimeSpanQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getGamesV1PlayersPlayerIdSnapshotsQueryKey(
  params: Parameters<typeof client.games.v1.players>[0],
  options?: Parameters<ReturnType<typeof client.games.v1.players>['snapshots']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/v1/players/{playerId}/snapshots', params, keyArgs] as const
}

export function getGamesV1PlayersPlayerIdSnapshotsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['snapshots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['snapshots']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1.players>[0],
  options?: Parameters<ReturnType<typeof client.games.v1.players>['snapshots']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['snapshots']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGamesV1PlayersPlayerIdSnapshotsQueryKey>
  >({
    queryKey: getGamesV1PlayersPlayerIdSnapshotsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.games.v1
        .players(params)
        .snapshots.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGamesV1PlayersPlayerIdSnapshots<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['snapshots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['snapshots']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.games.v1.players>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['snapshots']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGamesV1PlayersPlayerIdSnapshotsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games.v1.players>['snapshots']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGamesV1PlayersPlayerIdSnapshotsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getGamesV1RevisionsCheckQueryKey(
  options: Parameters<typeof client.games.v1.revisions.check.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/v1/revisions/check', keyArgs] as const
}

export function getGamesV1RevisionsCheckQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.games.v1.revisions.check.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.v1.revisions.check.get>>['error'], null>,
>(options: Parameters<typeof client.games.v1.revisions.check.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.games.v1.revisions.check.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGamesV1RevisionsCheckQueryKey>
  >({
    queryKey: getGamesV1RevisionsCheckQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.games.v1.revisions.check.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGamesV1RevisionsCheck<
  TData = Extract<
    Awaited<ReturnType<typeof client.games.v1.revisions.check.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.v1.revisions.check.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.games.v1.revisions.check.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGamesV1RevisionsCheckQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.games.v1.revisions.check.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGamesV1RevisionsCheckQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGamesV1SnapshotsSnapshotIdQueryKey(
  params: Parameters<typeof client.games.v1.snapshots>[0],
  options?: Parameters<ReturnType<typeof client.games.v1.snapshots>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/v1/snapshots/{snapshotId}', params, keyArgs] as const
}

export function getGamesV1SnapshotsSnapshotIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.snapshots>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.snapshots>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1.snapshots>[0],
  options?: Parameters<ReturnType<typeof client.games.v1.snapshots>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.games.v1.snapshots>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGamesV1SnapshotsSnapshotIdQueryKey>
  >({
    queryKey: getGamesV1SnapshotsSnapshotIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.games.v1
        .snapshots(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGamesV1SnapshotsSnapshotId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.snapshots>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.snapshots>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.games.v1.snapshots>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games.v1.snapshots>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGamesV1SnapshotsSnapshotIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games.v1.snapshots>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGamesV1SnapshotsSnapshotIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getGamesV1StatsQueryKey() {
  return ['games', '/games/v1/stats'] as const
}

export function getGamesV1StatsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.games.v1.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.v1.stats.get>>['error'], null>,
>(options?: Parameters<typeof client.games.v1.stats.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.games.v1.stats.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGamesV1StatsQueryKey>
  >({
    queryKey: getGamesV1StatsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.games.v1.stats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGamesV1Stats<
  TData = Extract<Awaited<ReturnType<typeof client.games.v1.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.v1.stats.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.games.v1.stats.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGamesV1StatsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.games.v1.stats.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGamesV1StatsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
