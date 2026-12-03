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

export function getGamesV1AchievementsQueryKey(
  options?: Parameters<typeof client.games.v1.achievements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/v1/achievements', keyArgs] as const
}

export function getGamesV1AchievementsQueryOptions(
  options?: Parameters<typeof client.games.v1.achievements.get>[0],
) {
  return {
    queryKey: getGamesV1AchievementsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.games.v1.achievements.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGamesV1Achievements<
  TData = Extract<
    Awaited<ReturnType<typeof client.games.v1.achievements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.v1.achievements.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.games.v1.achievements.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.games.v1.achievements.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGamesV1AchievementsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.games.v1.achievements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGamesV1AchievementsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.games.v1.achievements.get({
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

export function usePostGamesV1AchievementsUpdateMultiple<
  TError = Exclude<
    Awaited<ReturnType<typeof client.games.v1.achievements.updateMultiple.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGamesV1AchievementsUpdateMultipleMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.games.v1.achievements>[0]>) {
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
        .achievements(toValue(params))
        .increment.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGamesV1AchievementsAchievementIdIncrement<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.games.v1.achievements>['increment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1.achievements>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGamesV1AchievementsAchievementIdIncrementMutationOptions<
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

export function getPostGamesV1AchievementsAchievementIdRevealMutationKey() {
  return ['games', '/games/v1/achievements/{achievementId}/reveal', 'POST'] as const
}

export function getPostGamesV1AchievementsAchievementIdRevealMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.achievements>['reveal']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.games.v1.achievements>[0]>) {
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
      const { data, error } = await client.games.v1
        .achievements(toValue(params))
        .reveal.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGamesV1AchievementsAchievementIdReveal<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.achievements>['reveal']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1.achievements>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGamesV1AchievementsAchievementIdRevealMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<typeof client.games.v1.achievements>[0]>) {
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
        .achievements(toValue(params))
        .setStepsAtLeast.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGamesV1AchievementsAchievementIdSetStepsAtLeast<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.games.v1.achievements>['setStepsAtLeast']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1.achievements>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGamesV1AchievementsAchievementIdSetStepsAtLeastMutationOptions<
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

export function getPostGamesV1AchievementsAchievementIdUnlockMutationKey() {
  return ['games', '/games/v1/achievements/{achievementId}/unlock', 'POST'] as const
}

export function getPostGamesV1AchievementsAchievementIdUnlockMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.achievements>['unlock']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.games.v1.achievements>[0]>) {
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
      const { data, error } = await client.games.v1
        .achievements(toValue(params))
        .unlock.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGamesV1AchievementsAchievementIdUnlock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.achievements>['unlock']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1.achievements>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGamesV1AchievementsAchievementIdUnlockMutationOptions<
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

export function usePostGamesV1ApplicationsGetEndPoint<
  TError = Exclude<
    Awaited<ReturnType<typeof client.games.v1.applications.getEndPoint.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGamesV1ApplicationsGetEndPointMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostGamesV1ApplicationsPlayed<
  TError = Exclude<
    Awaited<ReturnType<typeof client.games.v1.applications.played.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGamesV1ApplicationsPlayedMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGamesV1ApplicationsApplicationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1.applications>[0]>,
  options?: Parameters<ReturnType<typeof client.games.v1.applications>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/v1/applications/{applicationId}', toValue(params), keyArgs] as const
}

export function getGamesV1ApplicationsApplicationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1.applications>[0]>,
  options?: Parameters<ReturnType<typeof client.games.v1.applications>['get']>[0],
) {
  return {
    queryKey: computed(() => getGamesV1ApplicationsApplicationIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.games.v1
        .applications(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGamesV1ApplicationsApplicationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.applications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.applications>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1.applications>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games.v1.applications>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games.v1.applications>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGamesV1ApplicationsApplicationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games.v1.applications>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGamesV1ApplicationsApplicationIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.games.v1
          .applications(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGamesV1ApplicationsApplicationIdVerifyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1.applications>[0]>,
) {
  return ['games', '/games/v1/applications/{applicationId}/verify', toValue(params)] as const
}

export function getGamesV1ApplicationsApplicationIdVerifyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1.applications>[0]>,
  options?: Parameters<ReturnType<typeof client.games.v1.applications>['verify']['get']>[0],
) {
  return {
    queryKey: computed(() => getGamesV1ApplicationsApplicationIdVerifyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.games.v1
        .applications(toValue(params))
        .verify.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGamesV1ApplicationsApplicationIdVerify<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.applications>['verify']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.applications>['verify']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1.applications>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games.v1.applications>['verify']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games.v1.applications>['verify']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGamesV1ApplicationsApplicationIdVerifyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games.v1.applications>['verify']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGamesV1ApplicationsApplicationIdVerifyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.games.v1
          .applications(toValue(params))
          .verify.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGamesV1EventDefinitionsQueryKey(
  options?: Parameters<typeof client.games.v1.eventDefinitions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/v1/eventDefinitions', keyArgs] as const
}

export function getGamesV1EventDefinitionsQueryOptions(
  options?: Parameters<typeof client.games.v1.eventDefinitions.get>[0],
) {
  return {
    queryKey: getGamesV1EventDefinitionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.games.v1.eventDefinitions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGamesV1EventDefinitions<
  TData = Extract<
    Awaited<ReturnType<typeof client.games.v1.eventDefinitions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.v1.eventDefinitions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.games.v1.eventDefinitions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.games.v1.eventDefinitions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGamesV1EventDefinitionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.games.v1.eventDefinitions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGamesV1EventDefinitionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.games.v1.eventDefinitions.get({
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

export function getGamesV1EventsQueryKey(
  options?: Parameters<typeof client.games.v1.events.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/v1/events', keyArgs] as const
}

export function getGamesV1EventsQueryOptions(
  options?: Parameters<typeof client.games.v1.events.get>[0],
) {
  return {
    queryKey: getGamesV1EventsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.games.v1.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGamesV1Events<
  TData = Extract<Awaited<ReturnType<typeof client.games.v1.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.v1.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.games.v1.events.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.games.v1.events.get>>, { error: null }>['data'],
          ReturnType<typeof getGamesV1EventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.games.v1.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGamesV1EventsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.games.v1.events.get({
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

export function usePostGamesV1Events<
  TError = Exclude<Awaited<ReturnType<typeof client.games.v1.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.games.v1.events.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.games.v1.events.post>[0]
            options?: Parameters<typeof client.games.v1.events.post>[1]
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
  const mutationDefaults = getPostGamesV1EventsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGamesV1LeaderboardsQueryKey(
  options?: Parameters<typeof client.games.v1.leaderboards.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/v1/leaderboards', keyArgs] as const
}

export function getGamesV1LeaderboardsQueryOptions(
  options?: Parameters<typeof client.games.v1.leaderboards.get>[0],
) {
  return {
    queryKey: getGamesV1LeaderboardsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.games.v1.leaderboards.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGamesV1Leaderboards<
  TData = Extract<
    Awaited<ReturnType<typeof client.games.v1.leaderboards.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.v1.leaderboards.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.games.v1.leaderboards.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.games.v1.leaderboards.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGamesV1LeaderboardsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.games.v1.leaderboards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGamesV1LeaderboardsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.games.v1.leaderboards.get({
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

export function usePostGamesV1LeaderboardsScores<
  TError = Exclude<
    Awaited<ReturnType<typeof client.games.v1.leaderboards.scores.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGamesV1LeaderboardsScoresMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGamesV1LeaderboardsLeaderboardIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1.leaderboards>[0]>,
  options?: Parameters<ReturnType<typeof client.games.v1.leaderboards>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/v1/leaderboards/{leaderboardId}', toValue(params), keyArgs] as const
}

export function getGamesV1LeaderboardsLeaderboardIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1.leaderboards>[0]>,
  options?: Parameters<ReturnType<typeof client.games.v1.leaderboards>['get']>[0],
) {
  return {
    queryKey: computed(() => getGamesV1LeaderboardsLeaderboardIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.games.v1
        .leaderboards(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGamesV1LeaderboardsLeaderboardId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.leaderboards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.leaderboards>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1.leaderboards>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games.v1.leaderboards>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games.v1.leaderboards>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGamesV1LeaderboardsLeaderboardIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games.v1.leaderboards>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGamesV1LeaderboardsLeaderboardIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.games.v1
          .leaderboards(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.games.v1.leaderboards>[0]>) {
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
      const { data, error } = await client.games.v1
        .leaderboards(toValue(params))
        .scores.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGamesV1LeaderboardsLeaderboardIdScores<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.leaderboards>['scores']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1.leaderboards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGamesV1LeaderboardsLeaderboardIdScoresMutationOptions<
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

export function getGamesV1LeaderboardsLeaderboardIdScoresCollectionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1.leaderboards>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.games.v1.leaderboards>['scores']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.games.v1.leaderboards>['scores']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'games',
    '/games/v1/leaderboards/{leaderboardId}/scores/{collection}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getGamesV1LeaderboardsLeaderboardIdScoresCollectionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1.leaderboards>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.games.v1.leaderboards>['scores']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.games.v1.leaderboards>['scores']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGamesV1LeaderboardsLeaderboardIdScoresCollectionQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.games.v1
        .leaderboards(toValue(params))
        .scores(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGamesV1LeaderboardsLeaderboardIdScoresCollection<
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
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1.leaderboards>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.games.v1.leaderboards>['scores']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.games.v1.leaderboards>['scores']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGamesV1LeaderboardsLeaderboardIdScoresCollectionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.games.v1.leaderboards>['scores']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGamesV1LeaderboardsLeaderboardIdScoresCollectionQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.games.v1
          .leaderboards(toValue(params))
          .scores(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGamesV1LeaderboardsLeaderboardIdWindowCollectionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1.leaderboards>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.games.v1.leaderboards>['window']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.games.v1.leaderboards>['window']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'games',
    '/games/v1/leaderboards/{leaderboardId}/window/{collection}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getGamesV1LeaderboardsLeaderboardIdWindowCollectionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1.leaderboards>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.games.v1.leaderboards>['window']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.games.v1.leaderboards>['window']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGamesV1LeaderboardsLeaderboardIdWindowCollectionQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.games.v1
        .leaderboards(toValue(params))
        .window(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGamesV1LeaderboardsLeaderboardIdWindowCollection<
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
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1.leaderboards>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.games.v1.leaderboards>['window']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.games.v1.leaderboards>['window']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGamesV1LeaderboardsLeaderboardIdWindowCollectionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.games.v1.leaderboards>['window']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGamesV1LeaderboardsLeaderboardIdWindowCollectionQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.games.v1
          .leaderboards(toValue(params))
          .window(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGamesV1MetagameConfigQueryKey() {
  return ['games', '/games/v1/metagameConfig'] as const
}

export function getGamesV1MetagameConfigQueryOptions(
  options?: Parameters<typeof client.games.v1.metagameConfig.get>[0],
) {
  return {
    queryKey: getGamesV1MetagameConfigQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.games.v1.metagameConfig.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGamesV1MetagameConfig<
  TData = Extract<
    Awaited<ReturnType<typeof client.games.v1.metagameConfig.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.v1.metagameConfig.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.games.v1.metagameConfig.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.games.v1.metagameConfig.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGamesV1MetagameConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.games.v1.metagameConfig.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGamesV1MetagameConfigQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.games.v1.metagameConfig.get({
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

export function getGamesV1PlayersMeMultipleApplicationPlayerIdsQueryKey(
  options?: Parameters<typeof client.games.v1.players.me.multipleApplicationPlayerIds.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/v1/players/me/multipleApplicationPlayerIds', keyArgs] as const
}

export function getGamesV1PlayersMeMultipleApplicationPlayerIdsQueryOptions(
  options?: Parameters<typeof client.games.v1.players.me.multipleApplicationPlayerIds.get>[0],
) {
  return {
    queryKey: getGamesV1PlayersMeMultipleApplicationPlayerIdsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.games.v1.players.me.multipleApplicationPlayerIds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGamesV1PlayersMeMultipleApplicationPlayerIds<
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
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.games.v1.players.me.multipleApplicationPlayerIds.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.games.v1.players.me.multipleApplicationPlayerIds.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGamesV1PlayersMeMultipleApplicationPlayerIdsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.games.v1.players.me.multipleApplicationPlayerIds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGamesV1PlayersMeMultipleApplicationPlayerIdsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.games.v1.players.me.multipleApplicationPlayerIds.get({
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

export function getGamesV1PlayersMePlayersCollectionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1.players.me.players>[0]>,
  options?: Parameters<ReturnType<typeof client.games.v1.players.me.players>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/v1/players/me/players/{collection}', toValue(params), keyArgs] as const
}

export function getGamesV1PlayersMePlayersCollectionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1.players.me.players>[0]>,
  options?: Parameters<ReturnType<typeof client.games.v1.players.me.players>['get']>[0],
) {
  return {
    queryKey: computed(() => getGamesV1PlayersMePlayersCollectionQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.games.v1.players.me
        .players(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGamesV1PlayersMePlayersCollection<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.players.me.players>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.players.me.players>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1.players.me.players>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games.v1.players.me.players>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games.v1.players.me.players>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGamesV1PlayersMePlayersCollectionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games.v1.players.me.players>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGamesV1PlayersMePlayersCollectionQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.games.v1.players.me
          .players(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGamesV1PlayersMeScopedIdsQueryKey() {
  return ['games', '/games/v1/players/me/scopedIds'] as const
}

export function getGamesV1PlayersMeScopedIdsQueryOptions(
  options?: Parameters<typeof client.games.v1.players.me.scopedIds.get>[0],
) {
  return {
    queryKey: getGamesV1PlayersMeScopedIdsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.games.v1.players.me.scopedIds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGamesV1PlayersMeScopedIds<
  TData = Extract<
    Awaited<ReturnType<typeof client.games.v1.players.me.scopedIds.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.games.v1.players.me.scopedIds.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.games.v1.players.me.scopedIds.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.games.v1.players.me.scopedIds.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGamesV1PlayersMeScopedIdsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.games.v1.players.me.scopedIds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGamesV1PlayersMeScopedIdsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.games.v1.players.me.scopedIds.get({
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

export function getGamesV1PlayersPlayerIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1.players>[0]>,
  options?: Parameters<ReturnType<typeof client.games.v1.players>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/v1/players/{playerId}', toValue(params), keyArgs] as const
}

export function getGamesV1PlayersPlayerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1.players>[0]>,
  options?: Parameters<ReturnType<typeof client.games.v1.players>['get']>[0],
) {
  return {
    queryKey: computed(() => getGamesV1PlayersPlayerIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.games.v1
        .players(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGamesV1PlayersPlayerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1.players>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGamesV1PlayersPlayerIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games.v1.players>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGamesV1PlayersPlayerIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.games.v1
          .players(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGamesV1PlayersPlayerIdAchievementsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1.players>[0]>,
  options?: Parameters<ReturnType<typeof client.games.v1.players>['achievements']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/v1/players/{playerId}/achievements', toValue(params), keyArgs] as const
}

export function getGamesV1PlayersPlayerIdAchievementsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1.players>[0]>,
  options?: Parameters<ReturnType<typeof client.games.v1.players>['achievements']['get']>[0],
) {
  return {
    queryKey: computed(() => getGamesV1PlayersPlayerIdAchievementsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.games.v1
        .players(toValue(params))
        .achievements.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGamesV1PlayersPlayerIdAchievements<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['achievements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['achievements']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1.players>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['achievements']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['achievements']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGamesV1PlayersPlayerIdAchievementsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games.v1.players>['achievements']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGamesV1PlayersPlayerIdAchievementsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.games.v1
          .players(toValue(params))
          .achievements.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGamesV1PlayersPlayerIdCategoriesCollectionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1.players>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.games.v1.players>['categories']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.games.v1.players>['categories']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'games',
    '/games/v1/players/{playerId}/categories/{collection}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getGamesV1PlayersPlayerIdCategoriesCollectionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1.players>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.games.v1.players>['categories']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.games.v1.players>['categories']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGamesV1PlayersPlayerIdCategoriesCollectionQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.games.v1
        .players(toValue(params))
        .categories(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGamesV1PlayersPlayerIdCategoriesCollection<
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
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1.players>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.games.v1.players>['categories']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.games.v1.players>['categories']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGamesV1PlayersPlayerIdCategoriesCollectionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.games.v1.players>['categories']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGamesV1PlayersPlayerIdCategoriesCollectionQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.games.v1
          .players(toValue(params))
          .categories(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGamesV1PlayersPlayerIdLeaderboardsLeaderboardIdScoresTimeSpanQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1.players>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.games.v1.players>['leaderboards']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.games.v1.players>['leaderboards']>['scores']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getGamesV1PlayersPlayerIdLeaderboardsLeaderboardIdScoresTimeSpanQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1.players>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.games.v1.players>['leaderboards']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.games.v1.players>['leaderboards']>['scores']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.games.v1.players>['leaderboards']>['scores']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGamesV1PlayersPlayerIdLeaderboardsLeaderboardIdScoresTimeSpanQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.games.v1
        .players(toValue(params))
        .leaderboards(toValue(params2))
        .scores(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGamesV1PlayersPlayerIdLeaderboardsLeaderboardIdScoresTimeSpan<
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
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1.players>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.games.v1.players>['leaderboards']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.games.v1.players>['leaderboards']>['scores']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<
            typeof getGamesV1PlayersPlayerIdLeaderboardsLeaderboardIdScoresTimeSpanQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.games.v1.players>['leaderboards']>['scores']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGamesV1PlayersPlayerIdLeaderboardsLeaderboardIdScoresTimeSpanQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.games.v1
          .players(toValue(params))
          .leaderboards(toValue(params2))
          .scores(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGamesV1PlayersPlayerIdSnapshotsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1.players>[0]>,
  options?: Parameters<ReturnType<typeof client.games.v1.players>['snapshots']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/v1/players/{playerId}/snapshots', toValue(params), keyArgs] as const
}

export function getGamesV1PlayersPlayerIdSnapshotsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1.players>[0]>,
  options?: Parameters<ReturnType<typeof client.games.v1.players>['snapshots']['get']>[0],
) {
  return {
    queryKey: computed(() => getGamesV1PlayersPlayerIdSnapshotsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.games.v1
        .players(toValue(params))
        .snapshots.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGamesV1PlayersPlayerIdSnapshots<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['snapshots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['snapshots']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1.players>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['snapshots']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['snapshots']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGamesV1PlayersPlayerIdSnapshotsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games.v1.players>['snapshots']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGamesV1PlayersPlayerIdSnapshotsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.games.v1
          .players(toValue(params))
          .snapshots.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGamesV1RevisionsCheckQueryKey(
  options: Parameters<typeof client.games.v1.revisions.check.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/v1/revisions/check', keyArgs] as const
}

export function getGamesV1RevisionsCheckQueryOptions(
  options: Parameters<typeof client.games.v1.revisions.check.get>[0],
) {
  return {
    queryKey: getGamesV1RevisionsCheckQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.games.v1.revisions.check.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGamesV1RevisionsCheck<
  TData = Extract<
    Awaited<ReturnType<typeof client.games.v1.revisions.check.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.v1.revisions.check.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.games.v1.revisions.check.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.games.v1.revisions.check.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGamesV1RevisionsCheckQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.games.v1.revisions.check.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGamesV1RevisionsCheckQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.games.v1.revisions.check.get({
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

export function getGamesV1SnapshotsSnapshotIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1.snapshots>[0]>,
  options?: Parameters<ReturnType<typeof client.games.v1.snapshots>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/v1/snapshots/{snapshotId}', toValue(params), keyArgs] as const
}

export function getGamesV1SnapshotsSnapshotIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1.snapshots>[0]>,
  options?: Parameters<ReturnType<typeof client.games.v1.snapshots>['get']>[0],
) {
  return {
    queryKey: computed(() => getGamesV1SnapshotsSnapshotIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.games.v1
        .snapshots(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGamesV1SnapshotsSnapshotId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.snapshots>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.snapshots>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1.snapshots>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games.v1.snapshots>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.games.v1.snapshots>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGamesV1SnapshotsSnapshotIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.games.v1.snapshots>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGamesV1SnapshotsSnapshotIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.games.v1
          .snapshots(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGamesV1StatsQueryKey() {
  return ['games', '/games/v1/stats'] as const
}

export function getGamesV1StatsQueryOptions(
  options?: Parameters<typeof client.games.v1.stats.get>[0],
) {
  return {
    queryKey: getGamesV1StatsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.games.v1.stats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGamesV1Stats<
  TData = Extract<Awaited<ReturnType<typeof client.games.v1.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.v1.stats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.games.v1.stats.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.games.v1.stats.get>>, { error: null }>['data'],
          ReturnType<typeof getGamesV1StatsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.games.v1.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGamesV1StatsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.games.v1.stats.get({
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
