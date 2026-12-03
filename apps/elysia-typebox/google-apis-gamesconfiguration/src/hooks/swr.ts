import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getGamesKey() {
  return ['games'] as const
}

export function getGetGamesV1configurationAchievementsAchievementIdKey(
  params: Parameters<typeof client.games.v1configuration.achievements>[0],
) {
  return ['games', '/games/v1configuration/achievements/{achievementId}', params] as const
}

export function useGetGamesV1configurationAchievementsAchievementId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.games.v1configuration.achievements>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1configuration.achievements>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1configuration.achievements>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.games.v1configuration.achievements>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1configurationAchievementsAchievementIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1configuration.achievements>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1configuration
          .achievements(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGamesV1configurationAchievementsAchievementId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.games.v1configuration.achievements>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1configuration.achievements>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1configuration.achievements>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.games.v1configuration.achievements>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1configurationAchievementsAchievementIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1configuration.achievements>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1configuration
          .achievements(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutGamesV1configurationAchievementsAchievementIdKey() {
  return ['games', '/games/v1configuration/achievements/{achievementId}', 'PUT'] as const
}

export function usePutGamesV1configurationAchievementsAchievementId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.games.v1configuration.achievements>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1configuration.achievements>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1configuration.achievements>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.games.v1configuration.achievements>['put']>[0]
        options?: Parameters<ReturnType<typeof client.games.v1configuration.achievements>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutGamesV1configurationAchievementsAchievementIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1configuration.achievements>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.games.v1configuration.achievements>['put']>[0]
        options?: Parameters<ReturnType<typeof client.games.v1configuration.achievements>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.games.v1configuration.achievements>['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.games.v1configuration.achievements>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.games.v1configuration
          .achievements(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteGamesV1configurationAchievementsAchievementIdKey() {
  return ['games', '/games/v1configuration/achievements/{achievementId}', 'DELETE'] as const
}

export function useDeleteGamesV1configurationAchievementsAchievementId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.games.v1configuration.achievements>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1configuration.achievements>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1configuration.achievements>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.games.v1configuration.achievements>['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.games.v1configuration.achievements>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGamesV1configurationAchievementsAchievementIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1configuration.achievements>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.games.v1configuration.achievements>['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.games.v1configuration.achievements>['delete']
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
              ReturnType<typeof client.games.v1configuration.achievements>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.games.v1configuration.achievements>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.games.v1configuration
          .achievements(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGamesV1configurationApplicationsApplicationIdAchievementsKey(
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

export function useGetGamesV1configurationApplicationsApplicationIdAchievements<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.games.v1configuration.applications>['achievements']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.games.v1configuration.applications>['achievements']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1configurationApplicationsApplicationIdAchievementsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.games.v1configuration.applications>['achievements']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1configuration
          .applications(params)
          .achievements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGamesV1configurationApplicationsApplicationIdAchievements<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.games.v1configuration.applications>['achievements']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.games.v1configuration.applications>['achievements']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1configurationApplicationsApplicationIdAchievementsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.games.v1configuration.applications>['achievements']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1configuration
          .applications(params)
          .achievements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGamesV1configurationApplicationsApplicationIdAchievementsKey() {
  return [
    'games',
    '/games/v1configuration/applications/{applicationId}/achievements',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.games.v1configuration.applications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.games.v1configuration.applications>['achievements']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.games.v1configuration.applications>['achievements']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.games.v1configuration.applications>['achievements']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGamesV1configurationApplicationsApplicationIdAchievementsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.games.v1configuration.applications>['achievements']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.games.v1configuration.applications>['achievements']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.games.v1configuration.applications>['achievements']['post']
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
            body: Parameters<
              ReturnType<typeof client.games.v1configuration.applications>['achievements']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.games.v1configuration.applications>['achievements']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.games.v1configuration
          .applications(params)
          .achievements.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGamesV1configurationApplicationsApplicationIdLeaderboardsKey(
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

export function useGetGamesV1configurationApplicationsApplicationIdLeaderboards<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.games.v1configuration.applications>['leaderboards']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.games.v1configuration.applications>['leaderboards']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1configurationApplicationsApplicationIdLeaderboardsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.games.v1configuration.applications>['leaderboards']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1configuration
          .applications(params)
          .leaderboards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGamesV1configurationApplicationsApplicationIdLeaderboards<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.games.v1configuration.applications>['leaderboards']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.games.v1configuration.applications>['leaderboards']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1configurationApplicationsApplicationIdLeaderboardsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.games.v1configuration.applications>['leaderboards']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1configuration
          .applications(params)
          .leaderboards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGamesV1configurationApplicationsApplicationIdLeaderboardsKey() {
  return [
    'games',
    '/games/v1configuration/applications/{applicationId}/leaderboards',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.games.v1configuration.applications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.games.v1configuration.applications>['leaderboards']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.games.v1configuration.applications>['leaderboards']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.games.v1configuration.applications>['leaderboards']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGamesV1configurationApplicationsApplicationIdLeaderboardsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.games.v1configuration.applications>['leaderboards']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.games.v1configuration.applications>['leaderboards']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.games.v1configuration.applications>['leaderboards']['post']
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
            body: Parameters<
              ReturnType<typeof client.games.v1configuration.applications>['leaderboards']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.games.v1configuration.applications>['leaderboards']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.games.v1configuration
          .applications(params)
          .leaderboards.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGamesV1configurationLeaderboardsLeaderboardIdKey(
  params: Parameters<typeof client.games.v1configuration.leaderboards>[0],
) {
  return ['games', '/games/v1configuration/leaderboards/{leaderboardId}', params] as const
}

export function useGetGamesV1configurationLeaderboardsLeaderboardId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.games.v1configuration.leaderboards>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1configuration.leaderboards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1configuration.leaderboards>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.games.v1configuration.leaderboards>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1configurationLeaderboardsLeaderboardIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1configuration.leaderboards>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1configuration
          .leaderboards(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGamesV1configurationLeaderboardsLeaderboardId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.games.v1configuration.leaderboards>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1configuration.leaderboards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1configuration.leaderboards>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.games.v1configuration.leaderboards>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1configurationLeaderboardsLeaderboardIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1configuration.leaderboards>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1configuration
          .leaderboards(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutGamesV1configurationLeaderboardsLeaderboardIdKey() {
  return ['games', '/games/v1configuration/leaderboards/{leaderboardId}', 'PUT'] as const
}

export function usePutGamesV1configurationLeaderboardsLeaderboardId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.games.v1configuration.leaderboards>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1configuration.leaderboards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1configuration.leaderboards>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.games.v1configuration.leaderboards>['put']>[0]
        options?: Parameters<ReturnType<typeof client.games.v1configuration.leaderboards>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutGamesV1configurationLeaderboardsLeaderboardIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1configuration.leaderboards>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.games.v1configuration.leaderboards>['put']>[0]
        options?: Parameters<ReturnType<typeof client.games.v1configuration.leaderboards>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.games.v1configuration.leaderboards>['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.games.v1configuration.leaderboards>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.games.v1configuration
          .leaderboards(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteGamesV1configurationLeaderboardsLeaderboardIdKey() {
  return ['games', '/games/v1configuration/leaderboards/{leaderboardId}', 'DELETE'] as const
}

export function useDeleteGamesV1configurationLeaderboardsLeaderboardId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.games.v1configuration.leaderboards>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1configuration.leaderboards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1configuration.leaderboards>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.games.v1configuration.leaderboards>['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.games.v1configuration.leaderboards>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGamesV1configurationLeaderboardsLeaderboardIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1configuration.leaderboards>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.games.v1configuration.leaderboards>['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.games.v1configuration.leaderboards>['delete']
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
              ReturnType<typeof client.games.v1configuration.leaderboards>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.games.v1configuration.leaderboards>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.games.v1configuration
          .leaderboards(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
