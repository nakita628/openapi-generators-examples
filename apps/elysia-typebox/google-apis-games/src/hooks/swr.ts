import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getGamesKey() {
  return ['games'] as const
}

export function getGetGamesV1AchievementsKey(
  options?: Parameters<typeof client.games.v1.achievements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/v1/achievements', keyArgs] as const
}

export function useGetGamesV1Achievements<
  TError = Exclude<Awaited<ReturnType<typeof client.games.v1.achievements.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.games.v1.achievements.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.games.v1.achievements.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1AchievementsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.games.v1.achievements.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1.achievements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGamesV1Achievements<
  TError = Exclude<Awaited<ReturnType<typeof client.games.v1.achievements.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.games.v1.achievements.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.games.v1.achievements.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1AchievementsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.games.v1.achievements.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1.achievements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGamesV1AchievementsUpdateMultipleKey() {
  return ['games', '/games/v1/achievements/updateMultiple', 'POST'] as const
}

export function usePostGamesV1AchievementsUpdateMultiple<
  TError = Exclude<
    Awaited<ReturnType<typeof client.games.v1.achievements.updateMultiple.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.games.v1.achievements.updateMultiple.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.games.v1.achievements.updateMultiple.post>[0]
      options?: Parameters<typeof client.games.v1.achievements.updateMultiple.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGamesV1AchievementsUpdateMultipleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.games.v1.achievements.updateMultiple.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.games.v1.achievements.updateMultiple.post>[0]
        options?: Parameters<typeof client.games.v1.achievements.updateMultiple.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.games.v1.achievements.updateMultiple.post>[0]
            options?: Parameters<typeof client.games.v1.achievements.updateMultiple.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.games.v1.achievements.updateMultiple.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGamesV1AchievementsAchievementIdIncrementKey() {
  return ['games', '/games/v1/achievements/{achievementId}/increment', 'POST'] as const
}

export function usePostGamesV1AchievementsAchievementIdIncrement<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.games.v1.achievements>['increment']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1.achievements>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1.achievements>['increment']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.games.v1.achievements>['increment']['post']>[0]
        options: Parameters<ReturnType<typeof client.games.v1.achievements>['increment']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGamesV1AchievementsAchievementIdIncrementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1.achievements>['increment']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.games.v1.achievements>['increment']['post']>[0]
        options: Parameters<ReturnType<typeof client.games.v1.achievements>['increment']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.games.v1.achievements>['increment']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.games.v1.achievements>['increment']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.games.v1
          .achievements(params)
          .increment.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGamesV1AchievementsAchievementIdRevealKey() {
  return ['games', '/games/v1/achievements/{achievementId}/reveal', 'POST'] as const
}

export function usePostGamesV1AchievementsAchievementIdReveal<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.achievements>['reveal']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1.achievements>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1.achievements>['reveal']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.games.v1.achievements>['reveal']['post']>[0]
        options?: Parameters<ReturnType<typeof client.games.v1.achievements>['reveal']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGamesV1AchievementsAchievementIdRevealKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1.achievements>['reveal']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.games.v1.achievements>['reveal']['post']>[0]
        options?: Parameters<ReturnType<typeof client.games.v1.achievements>['reveal']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.games.v1.achievements>['reveal']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.games.v1.achievements>['reveal']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.games.v1
          .achievements(params)
          .reveal.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGamesV1AchievementsAchievementIdSetStepsAtLeastKey() {
  return ['games', '/games/v1/achievements/{achievementId}/setStepsAtLeast', 'POST'] as const
}

export function usePostGamesV1AchievementsAchievementIdSetStepsAtLeast<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.games.v1.achievements>['setStepsAtLeast']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1.achievements>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.games.v1.achievements>['setStepsAtLeast']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.games.v1.achievements>['setStepsAtLeast']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.games.v1.achievements>['setStepsAtLeast']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGamesV1AchievementsAchievementIdSetStepsAtLeastKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.games.v1.achievements>['setStepsAtLeast']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.games.v1.achievements>['setStepsAtLeast']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.games.v1.achievements>['setStepsAtLeast']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.games.v1.achievements>['setStepsAtLeast']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.games.v1.achievements>['setStepsAtLeast']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.games.v1
          .achievements(params)
          .setStepsAtLeast.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGamesV1AchievementsAchievementIdUnlockKey() {
  return ['games', '/games/v1/achievements/{achievementId}/unlock', 'POST'] as const
}

export function usePostGamesV1AchievementsAchievementIdUnlock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.achievements>['unlock']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1.achievements>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1.achievements>['unlock']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.games.v1.achievements>['unlock']['post']>[0]
        options?: Parameters<ReturnType<typeof client.games.v1.achievements>['unlock']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGamesV1AchievementsAchievementIdUnlockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1.achievements>['unlock']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.games.v1.achievements>['unlock']['post']>[0]
        options?: Parameters<ReturnType<typeof client.games.v1.achievements>['unlock']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.games.v1.achievements>['unlock']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.games.v1.achievements>['unlock']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.games.v1
          .achievements(params)
          .unlock.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGamesV1ApplicationsGetEndPointKey() {
  return ['games', '/games/v1/applications/getEndPoint', 'POST'] as const
}

export function usePostGamesV1ApplicationsGetEndPoint<
  TError = Exclude<
    Awaited<ReturnType<typeof client.games.v1.applications.getEndPoint.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.games.v1.applications.getEndPoint.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.games.v1.applications.getEndPoint.post>[0]
      options?: Parameters<typeof client.games.v1.applications.getEndPoint.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGamesV1ApplicationsGetEndPointKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.games.v1.applications.getEndPoint.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.games.v1.applications.getEndPoint.post>[0]
        options?: Parameters<typeof client.games.v1.applications.getEndPoint.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.games.v1.applications.getEndPoint.post>[0]
            options?: Parameters<typeof client.games.v1.applications.getEndPoint.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.games.v1.applications.getEndPoint.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGamesV1ApplicationsPlayedKey() {
  return ['games', '/games/v1/applications/played', 'POST'] as const
}

export function usePostGamesV1ApplicationsPlayed<
  TError = Exclude<
    Awaited<ReturnType<typeof client.games.v1.applications.played.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.games.v1.applications.played.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.games.v1.applications.played.post>[0]
      options?: Parameters<typeof client.games.v1.applications.played.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGamesV1ApplicationsPlayedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.games.v1.applications.played.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.games.v1.applications.played.post>[0]
        options?: Parameters<typeof client.games.v1.applications.played.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.games.v1.applications.played.post>[0]
            options?: Parameters<typeof client.games.v1.applications.played.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.games.v1.applications.played.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGamesV1ApplicationsApplicationIdKey(
  params: Parameters<typeof client.games.v1.applications>[0],
  options?: Parameters<ReturnType<typeof client.games.v1.applications>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/v1/applications/{applicationId}', params, keyArgs] as const
}

export function useGetGamesV1ApplicationsApplicationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.applications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1.applications>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.games.v1.applications>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1ApplicationsApplicationIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1.applications>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1.applications(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGamesV1ApplicationsApplicationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.applications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1.applications>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.games.v1.applications>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1ApplicationsApplicationIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1.applications>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1.applications(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGamesV1ApplicationsApplicationIdVerifyKey(
  params: Parameters<typeof client.games.v1.applications>[0],
) {
  return ['games', '/games/v1/applications/{applicationId}/verify', params] as const
}

export function useGetGamesV1ApplicationsApplicationIdVerify<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.applications>['verify']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1.applications>['verify']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.games.v1.applications>['verify']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1ApplicationsApplicationIdVerifyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1.applications>['verify']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1.applications(params).verify.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGamesV1ApplicationsApplicationIdVerify<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.applications>['verify']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1.applications>['verify']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.games.v1.applications>['verify']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1ApplicationsApplicationIdVerifyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1.applications>['verify']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1.applications(params).verify.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGamesV1EventDefinitionsKey(
  options?: Parameters<typeof client.games.v1.eventDefinitions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/v1/eventDefinitions', keyArgs] as const
}

export function useGetGamesV1EventDefinitions<
  TError = Exclude<Awaited<ReturnType<typeof client.games.v1.eventDefinitions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.games.v1.eventDefinitions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.games.v1.eventDefinitions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1EventDefinitionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.games.v1.eventDefinitions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1.eventDefinitions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGamesV1EventDefinitions<
  TError = Exclude<Awaited<ReturnType<typeof client.games.v1.eventDefinitions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.games.v1.eventDefinitions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.games.v1.eventDefinitions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1EventDefinitionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.games.v1.eventDefinitions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1.eventDefinitions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGamesV1EventsKey(options?: Parameters<typeof client.games.v1.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/v1/events', keyArgs] as const
}

export function useGetGamesV1Events<
  TError = Exclude<Awaited<ReturnType<typeof client.games.v1.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.games.v1.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.games.v1.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1EventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.games.v1.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGamesV1Events<
  TError = Exclude<Awaited<ReturnType<typeof client.games.v1.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.games.v1.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.games.v1.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1EventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.games.v1.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGamesV1EventsKey() {
  return ['games', '/games/v1/events', 'POST'] as const
}

export function usePostGamesV1Events<
  TError = Exclude<Awaited<ReturnType<typeof client.games.v1.events.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.games.v1.events.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.games.v1.events.post>[0]
      options?: Parameters<typeof client.games.v1.events.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGamesV1EventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.games.v1.events.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.games.v1.events.post>[0]
        options?: Parameters<typeof client.games.v1.events.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.games.v1.events.post>[0]
            options?: Parameters<typeof client.games.v1.events.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.games.v1.events.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGamesV1LeaderboardsKey(
  options?: Parameters<typeof client.games.v1.leaderboards.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/v1/leaderboards', keyArgs] as const
}

export function useGetGamesV1Leaderboards<
  TError = Exclude<Awaited<ReturnType<typeof client.games.v1.leaderboards.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.games.v1.leaderboards.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.games.v1.leaderboards.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1LeaderboardsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.games.v1.leaderboards.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1.leaderboards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGamesV1Leaderboards<
  TError = Exclude<Awaited<ReturnType<typeof client.games.v1.leaderboards.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.games.v1.leaderboards.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.games.v1.leaderboards.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1LeaderboardsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.games.v1.leaderboards.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1.leaderboards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGamesV1LeaderboardsScoresKey() {
  return ['games', '/games/v1/leaderboards/scores', 'POST'] as const
}

export function usePostGamesV1LeaderboardsScores<
  TError = Exclude<
    Awaited<ReturnType<typeof client.games.v1.leaderboards.scores.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.games.v1.leaderboards.scores.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.games.v1.leaderboards.scores.post>[0]
      options?: Parameters<typeof client.games.v1.leaderboards.scores.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGamesV1LeaderboardsScoresKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.games.v1.leaderboards.scores.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.games.v1.leaderboards.scores.post>[0]
        options?: Parameters<typeof client.games.v1.leaderboards.scores.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.games.v1.leaderboards.scores.post>[0]
            options?: Parameters<typeof client.games.v1.leaderboards.scores.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.games.v1.leaderboards.scores.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGamesV1LeaderboardsLeaderboardIdKey(
  params: Parameters<typeof client.games.v1.leaderboards>[0],
  options?: Parameters<ReturnType<typeof client.games.v1.leaderboards>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/v1/leaderboards/{leaderboardId}', params, keyArgs] as const
}

export function useGetGamesV1LeaderboardsLeaderboardId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.leaderboards>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1.leaderboards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1.leaderboards>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.games.v1.leaderboards>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1LeaderboardsLeaderboardIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1.leaderboards>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1.leaderboards(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGamesV1LeaderboardsLeaderboardId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.leaderboards>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1.leaderboards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1.leaderboards>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.games.v1.leaderboards>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1LeaderboardsLeaderboardIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1.leaderboards>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1.leaderboards(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGamesV1LeaderboardsLeaderboardIdScoresKey() {
  return ['games', '/games/v1/leaderboards/{leaderboardId}/scores', 'POST'] as const
}

export function usePostGamesV1LeaderboardsLeaderboardIdScores<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.leaderboards>['scores']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1.leaderboards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1.leaderboards>['scores']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.games.v1.leaderboards>['scores']['post']>[0]
        options: Parameters<ReturnType<typeof client.games.v1.leaderboards>['scores']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGamesV1LeaderboardsLeaderboardIdScoresKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1.leaderboards>['scores']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.games.v1.leaderboards>['scores']['post']>[0]
        options: Parameters<ReturnType<typeof client.games.v1.leaderboards>['scores']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.games.v1.leaderboards>['scores']['post']>[0]
            options: Parameters<
              ReturnType<typeof client.games.v1.leaderboards>['scores']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.games.v1
          .leaderboards(params)
          .scores.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGamesV1LeaderboardsLeaderboardIdScoresCollectionKey(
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

export function useGetGamesV1LeaderboardsLeaderboardIdScoresCollection<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.games.v1.leaderboards>['scores']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1.leaderboards>[0],
  params2: Parameters<ReturnType<typeof client.games.v1.leaderboards>['scores']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.games.v1.leaderboards>['scores']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.games.v1.leaderboards>['scores']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1LeaderboardsLeaderboardIdScoresCollectionKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.games.v1.leaderboards>['scores']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1
          .leaderboards(params)
          .scores(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGamesV1LeaderboardsLeaderboardIdScoresCollection<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.games.v1.leaderboards>['scores']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1.leaderboards>[0],
  params2: Parameters<ReturnType<typeof client.games.v1.leaderboards>['scores']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.games.v1.leaderboards>['scores']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.games.v1.leaderboards>['scores']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1LeaderboardsLeaderboardIdScoresCollectionKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.games.v1.leaderboards>['scores']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1
          .leaderboards(params)
          .scores(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGamesV1LeaderboardsLeaderboardIdWindowCollectionKey(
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

export function useGetGamesV1LeaderboardsLeaderboardIdWindowCollection<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.games.v1.leaderboards>['window']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1.leaderboards>[0],
  params2: Parameters<ReturnType<typeof client.games.v1.leaderboards>['window']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.games.v1.leaderboards>['window']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.games.v1.leaderboards>['window']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1LeaderboardsLeaderboardIdWindowCollectionKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.games.v1.leaderboards>['window']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1
          .leaderboards(params)
          .window(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGamesV1LeaderboardsLeaderboardIdWindowCollection<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.games.v1.leaderboards>['window']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1.leaderboards>[0],
  params2: Parameters<ReturnType<typeof client.games.v1.leaderboards>['window']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.games.v1.leaderboards>['window']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.games.v1.leaderboards>['window']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1LeaderboardsLeaderboardIdWindowCollectionKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.games.v1.leaderboards>['window']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1
          .leaderboards(params)
          .window(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGamesV1MetagameConfigKey() {
  return ['games', '/games/v1/metagameConfig'] as const
}

export function useGetGamesV1MetagameConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.games.v1.metagameConfig.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.games.v1.metagameConfig.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.games.v1.metagameConfig.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1MetagameConfigKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.games.v1.metagameConfig.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1.metagameConfig.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGamesV1MetagameConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.games.v1.metagameConfig.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.games.v1.metagameConfig.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.games.v1.metagameConfig.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1MetagameConfigKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.games.v1.metagameConfig.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1.metagameConfig.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGamesV1PlayersMeMultipleApplicationPlayerIdsKey(
  options?: Parameters<typeof client.games.v1.players.me.multipleApplicationPlayerIds.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/v1/players/me/multipleApplicationPlayerIds', keyArgs] as const
}

export function useGetGamesV1PlayersMeMultipleApplicationPlayerIds<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.games.v1.players.me.multipleApplicationPlayerIds.get>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.games.v1.players.me.multipleApplicationPlayerIds.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.games.v1.players.me.multipleApplicationPlayerIds.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1PlayersMeMultipleApplicationPlayerIdsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.games.v1.players.me.multipleApplicationPlayerIds.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.games.v1.players.me.multipleApplicationPlayerIds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGamesV1PlayersMeMultipleApplicationPlayerIds<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.games.v1.players.me.multipleApplicationPlayerIds.get>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.games.v1.players.me.multipleApplicationPlayerIds.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.games.v1.players.me.multipleApplicationPlayerIds.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1PlayersMeMultipleApplicationPlayerIdsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.games.v1.players.me.multipleApplicationPlayerIds.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.games.v1.players.me.multipleApplicationPlayerIds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGamesV1PlayersMePlayersCollectionKey(
  params: Parameters<typeof client.games.v1.players.me.players>[0],
  options?: Parameters<ReturnType<typeof client.games.v1.players.me.players>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/v1/players/me/players/{collection}', params, keyArgs] as const
}

export function useGetGamesV1PlayersMePlayersCollection<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.players.me.players>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1.players.me.players>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1.players.me.players>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.games.v1.players.me.players>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1PlayersMePlayersCollectionKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1.players.me.players>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1.players.me.players(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGamesV1PlayersMePlayersCollection<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.players.me.players>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1.players.me.players>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1.players.me.players>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.games.v1.players.me.players>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1PlayersMePlayersCollectionKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1.players.me.players>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1.players.me.players(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGamesV1PlayersMeScopedIdsKey() {
  return ['games', '/games/v1/players/me/scopedIds'] as const
}

export function useGetGamesV1PlayersMeScopedIds<
  TError = Exclude<
    Awaited<ReturnType<typeof client.games.v1.players.me.scopedIds.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.games.v1.players.me.scopedIds.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.games.v1.players.me.scopedIds.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1PlayersMeScopedIdsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.games.v1.players.me.scopedIds.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1.players.me.scopedIds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGamesV1PlayersMeScopedIds<
  TError = Exclude<
    Awaited<ReturnType<typeof client.games.v1.players.me.scopedIds.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.games.v1.players.me.scopedIds.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.games.v1.players.me.scopedIds.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1PlayersMeScopedIdsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.games.v1.players.me.scopedIds.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1.players.me.scopedIds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGamesV1PlayersPlayerIdKey(
  params: Parameters<typeof client.games.v1.players>[0],
  options?: Parameters<ReturnType<typeof client.games.v1.players>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/v1/players/{playerId}', params, keyArgs] as const
}

export function useGetGamesV1PlayersPlayerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1.players>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.games.v1.players>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1PlayersPlayerIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1.players(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGamesV1PlayersPlayerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1.players>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.games.v1.players>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1PlayersPlayerIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1.players(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGamesV1PlayersPlayerIdAchievementsKey(
  params: Parameters<typeof client.games.v1.players>[0],
  options?: Parameters<ReturnType<typeof client.games.v1.players>['achievements']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/v1/players/{playerId}/achievements', params, keyArgs] as const
}

export function useGetGamesV1PlayersPlayerIdAchievements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['achievements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1.players>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['achievements']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.games.v1.players>['achievements']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1PlayersPlayerIdAchievementsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['achievements']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1
          .players(params)
          .achievements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGamesV1PlayersPlayerIdAchievements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['achievements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1.players>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['achievements']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.games.v1.players>['achievements']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1PlayersPlayerIdAchievementsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['achievements']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1
          .players(params)
          .achievements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGamesV1PlayersPlayerIdCategoriesCollectionKey(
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

export function useGetGamesV1PlayersPlayerIdCategoriesCollection<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.games.v1.players>['categories']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1.players>[0],
  params2: Parameters<ReturnType<typeof client.games.v1.players>['categories']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.games.v1.players>['categories']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.games.v1.players>['categories']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1PlayersPlayerIdCategoriesCollectionKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.games.v1.players>['categories']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1
          .players(params)
          .categories(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGamesV1PlayersPlayerIdCategoriesCollection<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.games.v1.players>['categories']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1.players>[0],
  params2: Parameters<ReturnType<typeof client.games.v1.players>['categories']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.games.v1.players>['categories']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.games.v1.players>['categories']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1PlayersPlayerIdCategoriesCollectionKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.games.v1.players>['categories']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1
          .players(params)
          .categories(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGamesV1PlayersPlayerIdLeaderboardsLeaderboardIdScoresTimeSpanKey(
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

export function useGetGamesV1PlayersPlayerIdLeaderboardsLeaderboardIdScoresTimeSpan<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.games.v1.players>['leaderboards']>['scores']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1PlayersPlayerIdLeaderboardsLeaderboardIdScoresTimeSpanKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1
          .players(params)
          .leaderboards(params2)
          .scores(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGamesV1PlayersPlayerIdLeaderboardsLeaderboardIdScoresTimeSpan<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.games.v1.players>['leaderboards']>['scores']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1PlayersPlayerIdLeaderboardsLeaderboardIdScoresTimeSpanKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1
          .players(params)
          .leaderboards(params2)
          .scores(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGamesV1PlayersPlayerIdSnapshotsKey(
  params: Parameters<typeof client.games.v1.players>[0],
  options?: Parameters<ReturnType<typeof client.games.v1.players>['snapshots']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/v1/players/{playerId}/snapshots', params, keyArgs] as const
}

export function useGetGamesV1PlayersPlayerIdSnapshots<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['snapshots']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1.players>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['snapshots']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.games.v1.players>['snapshots']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1PlayersPlayerIdSnapshotsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['snapshots']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1.players(params).snapshots.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGamesV1PlayersPlayerIdSnapshots<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['snapshots']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1.players>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['snapshots']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.games.v1.players>['snapshots']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1PlayersPlayerIdSnapshotsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1.players>['snapshots']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1.players(params).snapshots.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGamesV1RevisionsCheckKey(
  options: Parameters<typeof client.games.v1.revisions.check.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/v1/revisions/check', keyArgs] as const
}

export function useGetGamesV1RevisionsCheck<
  TError = Exclude<Awaited<ReturnType<typeof client.games.v1.revisions.check.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.games.v1.revisions.check.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.games.v1.revisions.check.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1RevisionsCheckKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.games.v1.revisions.check.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1.revisions.check.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGamesV1RevisionsCheck<
  TError = Exclude<Awaited<ReturnType<typeof client.games.v1.revisions.check.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.games.v1.revisions.check.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.games.v1.revisions.check.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1RevisionsCheckKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.games.v1.revisions.check.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1.revisions.check.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGamesV1SnapshotsSnapshotIdKey(
  params: Parameters<typeof client.games.v1.snapshots>[0],
  options?: Parameters<ReturnType<typeof client.games.v1.snapshots>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/v1/snapshots/{snapshotId}', params, keyArgs] as const
}

export function useGetGamesV1SnapshotsSnapshotId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.snapshots>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1.snapshots>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1.snapshots>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.games.v1.snapshots>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1SnapshotsSnapshotIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1.snapshots>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1.snapshots(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGamesV1SnapshotsSnapshotId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.games.v1.snapshots>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1.snapshots>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1.snapshots>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.games.v1.snapshots>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1SnapshotsSnapshotIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1.snapshots>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1.snapshots(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGamesV1StatsKey() {
  return ['games', '/games/v1/stats'] as const
}

export function useGetGamesV1Stats<
  TError = Exclude<Awaited<ReturnType<typeof client.games.v1.stats.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.games.v1.stats.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.games.v1.stats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGamesV1StatsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.games.v1.stats.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1.stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGamesV1Stats<
  TError = Exclude<Awaited<ReturnType<typeof client.games.v1.stats.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.games.v1.stats.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.games.v1.stats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGamesV1StatsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.games.v1.stats.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1.stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
