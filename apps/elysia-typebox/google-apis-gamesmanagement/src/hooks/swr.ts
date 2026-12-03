import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getGamesKey() {
  return ['games'] as const
}

export function getPostGamesV1managementAchievementsResetKey() {
  return ['games', '/games/v1management/achievements/reset', 'POST'] as const
}

export function usePostGamesV1managementAchievementsReset<
  TError = Exclude<
    Awaited<ReturnType<typeof client.games.v1management.achievements.reset.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.games.v1management.achievements.reset.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.games.v1management.achievements.reset.post>[0]
      options?: Parameters<typeof client.games.v1management.achievements.reset.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGamesV1managementAchievementsResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.games.v1management.achievements.reset.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.games.v1management.achievements.reset.post>[0]
        options?: Parameters<typeof client.games.v1management.achievements.reset.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.games.v1management.achievements.reset.post>[0]
            options?: Parameters<typeof client.games.v1management.achievements.reset.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.games.v1management.achievements.reset.post(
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

export function getPostGamesV1managementAchievementsResetAllForAllPlayersKey() {
  return ['games', '/games/v1management/achievements/resetAllForAllPlayers', 'POST'] as const
}

export function usePostGamesV1managementAchievementsResetAllForAllPlayers<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.games.v1management.achievements.resetAllForAllPlayers.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.games.v1management.achievements.resetAllForAllPlayers.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.games.v1management.achievements.resetAllForAllPlayers.post>[0]
      options?: Parameters<
        typeof client.games.v1management.achievements.resetAllForAllPlayers.post
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGamesV1managementAchievementsResetAllForAllPlayersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<typeof client.games.v1management.achievements.resetAllForAllPlayers.post>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          typeof client.games.v1management.achievements.resetAllForAllPlayers.post
        >[0]
        options?: Parameters<
          typeof client.games.v1management.achievements.resetAllForAllPlayers.post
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
              typeof client.games.v1management.achievements.resetAllForAllPlayers.post
            >[0]
            options?: Parameters<
              typeof client.games.v1management.achievements.resetAllForAllPlayers.post
            >[1]
          }
        },
      ) => {
        const { data, error } =
          await client.games.v1management.achievements.resetAllForAllPlayers.post(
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

export function getPostGamesV1managementAchievementsResetMultipleForAllPlayersKey() {
  return ['games', '/games/v1management/achievements/resetMultipleForAllPlayers', 'POST'] as const
}

export function usePostGamesV1managementAchievementsResetMultipleForAllPlayers<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.games.v1management.achievements.resetMultipleForAllPlayers.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<typeof client.games.v1management.achievements.resetMultipleForAllPlayers.post>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        typeof client.games.v1management.achievements.resetMultipleForAllPlayers.post
      >[0]
      options?: Parameters<
        typeof client.games.v1management.achievements.resetMultipleForAllPlayers.post
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGamesV1managementAchievementsResetMultipleForAllPlayersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<typeof client.games.v1management.achievements.resetMultipleForAllPlayers.post>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          typeof client.games.v1management.achievements.resetMultipleForAllPlayers.post
        >[0]
        options?: Parameters<
          typeof client.games.v1management.achievements.resetMultipleForAllPlayers.post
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
              typeof client.games.v1management.achievements.resetMultipleForAllPlayers.post
            >[0]
            options?: Parameters<
              typeof client.games.v1management.achievements.resetMultipleForAllPlayers.post
            >[1]
          }
        },
      ) => {
        const { data, error } =
          await client.games.v1management.achievements.resetMultipleForAllPlayers.post(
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

export function getPostGamesV1managementAchievementsAchievementIdResetKey() {
  return ['games', '/games/v1management/achievements/{achievementId}/reset', 'POST'] as const
}

export function usePostGamesV1managementAchievementsAchievementIdReset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.games.v1management.achievements>['reset']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1management.achievements>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.games.v1management.achievements>['reset']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.games.v1management.achievements>['reset']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.games.v1management.achievements>['reset']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGamesV1managementAchievementsAchievementIdResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.games.v1management.achievements>['reset']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.games.v1management.achievements>['reset']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.games.v1management.achievements>['reset']['post']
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
              ReturnType<typeof client.games.v1management.achievements>['reset']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.games.v1management.achievements>['reset']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.games.v1management
          .achievements(params)
          .reset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGamesV1managementAchievementsAchievementIdResetForAllPlayersKey() {
  return [
    'games',
    '/games/v1management/achievements/{achievementId}/resetForAllPlayers',
    'POST',
  ] as const
}

export function usePostGamesV1managementAchievementsAchievementIdResetForAllPlayers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.games.v1management.achievements>['resetForAllPlayers']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1management.achievements>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.games.v1management.achievements>['resetForAllPlayers']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.games.v1management.achievements>['resetForAllPlayers']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.games.v1management.achievements>['resetForAllPlayers']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostGamesV1managementAchievementsAchievementIdResetForAllPlayersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.games.v1management.achievements>['resetForAllPlayers']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.games.v1management.achievements>['resetForAllPlayers']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.games.v1management.achievements>['resetForAllPlayers']['post']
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
              ReturnType<
                typeof client.games.v1management.achievements
              >['resetForAllPlayers']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.games.v1management.achievements
              >['resetForAllPlayers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.games.v1management
          .achievements(params)
          .resetForAllPlayers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGamesV1managementApplicationsApplicationIdPlayersHiddenKey(
  params: Parameters<typeof client.games.v1management.applications>[0],
  options?: Parameters<
    ReturnType<typeof client.games.v1management.applications>['players']['hidden']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'games',
    '/games/v1management/applications/{applicationId}/players/hidden',
    params,
    keyArgs,
  ] as const
}

export function useGetGamesV1managementApplicationsApplicationIdPlayersHidden<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.games.v1management.applications>['players']['hidden']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1management.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.games.v1management.applications>['players']['hidden']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.games.v1management.applications>['players']['hidden']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1managementApplicationsApplicationIdPlayersHiddenKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.games.v1management.applications>['players']['hidden']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1management
          .applications(params)
          .players.hidden.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGamesV1managementApplicationsApplicationIdPlayersHidden<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.games.v1management.applications>['players']['hidden']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1management.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.games.v1management.applications>['players']['hidden']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.games.v1management.applications>['players']['hidden']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGamesV1managementApplicationsApplicationIdPlayersHiddenKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.games.v1management.applications>['players']['hidden']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.games.v1management
          .applications(params)
          .players.hidden.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGamesV1managementApplicationsApplicationIdPlayersHiddenPlayerIdKey() {
  return [
    'games',
    '/games/v1management/applications/{applicationId}/players/hidden/{playerId}',
    'POST',
  ] as const
}

export function usePostGamesV1managementApplicationsApplicationIdPlayersHiddenPlayerId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.games.v1management.applications>['players']['hidden']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1management.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.games.v1management.applications>['players']['hidden']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.games.v1management.applications>['players']['hidden']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.games.v1management.applications>['players']['hidden']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.games.v1management.applications>['players']['hidden']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostGamesV1managementApplicationsApplicationIdPlayersHiddenPlayerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.games.v1management.applications>['players']['hidden']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.games.v1management.applications>['players']['hidden']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.games.v1management.applications>['players']['hidden']
          >['post']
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
              ReturnType<
                ReturnType<typeof client.games.v1management.applications>['players']['hidden']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.games.v1management.applications>['players']['hidden']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.games.v1management
          .applications(params)
          .players.hidden(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteGamesV1managementApplicationsApplicationIdPlayersHiddenPlayerIdKey() {
  return [
    'games',
    '/games/v1management/applications/{applicationId}/players/hidden/{playerId}',
    'DELETE',
  ] as const
}

export function useDeleteGamesV1managementApplicationsApplicationIdPlayersHiddenPlayerId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.games.v1management.applications>['players']['hidden']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1management.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.games.v1management.applications>['players']['hidden']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.games.v1management.applications>['players']['hidden']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.games.v1management.applications>['players']['hidden']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.games.v1management.applications>['players']['hidden']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteGamesV1managementApplicationsApplicationIdPlayersHiddenPlayerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.games.v1management.applications>['players']['hidden']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.games.v1management.applications>['players']['hidden']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.games.v1management.applications>['players']['hidden']
          >['delete']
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
              ReturnType<
                ReturnType<typeof client.games.v1management.applications>['players']['hidden']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.games.v1management.applications>['players']['hidden']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.games.v1management
          .applications(params)
          .players.hidden(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGamesV1managementEventsResetKey() {
  return ['games', '/games/v1management/events/reset', 'POST'] as const
}

export function usePostGamesV1managementEventsReset<
  TError = Exclude<
    Awaited<ReturnType<typeof client.games.v1management.events.reset.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.games.v1management.events.reset.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.games.v1management.events.reset.post>[0]
      options?: Parameters<typeof client.games.v1management.events.reset.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGamesV1managementEventsResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.games.v1management.events.reset.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.games.v1management.events.reset.post>[0]
        options?: Parameters<typeof client.games.v1management.events.reset.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.games.v1management.events.reset.post>[0]
            options?: Parameters<typeof client.games.v1management.events.reset.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.games.v1management.events.reset.post(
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

export function getPostGamesV1managementEventsResetAllForAllPlayersKey() {
  return ['games', '/games/v1management/events/resetAllForAllPlayers', 'POST'] as const
}

export function usePostGamesV1managementEventsResetAllForAllPlayers<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.games.v1management.events.resetAllForAllPlayers.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.games.v1management.events.resetAllForAllPlayers.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.games.v1management.events.resetAllForAllPlayers.post>[0]
      options?: Parameters<typeof client.games.v1management.events.resetAllForAllPlayers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGamesV1managementEventsResetAllForAllPlayersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.games.v1management.events.resetAllForAllPlayers.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.games.v1management.events.resetAllForAllPlayers.post>[0]
        options?: Parameters<typeof client.games.v1management.events.resetAllForAllPlayers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.games.v1management.events.resetAllForAllPlayers.post>[0]
            options?: Parameters<
              typeof client.games.v1management.events.resetAllForAllPlayers.post
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.games.v1management.events.resetAllForAllPlayers.post(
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

export function getPostGamesV1managementEventsResetMultipleForAllPlayersKey() {
  return ['games', '/games/v1management/events/resetMultipleForAllPlayers', 'POST'] as const
}

export function usePostGamesV1managementEventsResetMultipleForAllPlayers<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.games.v1management.events.resetMultipleForAllPlayers.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.games.v1management.events.resetMultipleForAllPlayers.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.games.v1management.events.resetMultipleForAllPlayers.post>[0]
      options?: Parameters<
        typeof client.games.v1management.events.resetMultipleForAllPlayers.post
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGamesV1managementEventsResetMultipleForAllPlayersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<typeof client.games.v1management.events.resetMultipleForAllPlayers.post>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.games.v1management.events.resetMultipleForAllPlayers.post>[0]
        options?: Parameters<
          typeof client.games.v1management.events.resetMultipleForAllPlayers.post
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
              typeof client.games.v1management.events.resetMultipleForAllPlayers.post
            >[0]
            options?: Parameters<
              typeof client.games.v1management.events.resetMultipleForAllPlayers.post
            >[1]
          }
        },
      ) => {
        const { data, error } =
          await client.games.v1management.events.resetMultipleForAllPlayers.post(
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

export function getPostGamesV1managementEventsEventIdResetKey() {
  return ['games', '/games/v1management/events/{eventId}/reset', 'POST'] as const
}

export function usePostGamesV1managementEventsEventIdReset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.games.v1management.events>['reset']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1management.events>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1management.events>['reset']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.games.v1management.events>['reset']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.games.v1management.events>['reset']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGamesV1managementEventsEventIdResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.games.v1management.events>['reset']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.games.v1management.events>['reset']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.games.v1management.events>['reset']['post']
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
              ReturnType<typeof client.games.v1management.events>['reset']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.games.v1management.events>['reset']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.games.v1management
          .events(params)
          .reset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGamesV1managementEventsEventIdResetForAllPlayersKey() {
  return ['games', '/games/v1management/events/{eventId}/resetForAllPlayers', 'POST'] as const
}

export function usePostGamesV1managementEventsEventIdResetForAllPlayers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.games.v1management.events>['resetForAllPlayers']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1management.events>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.games.v1management.events>['resetForAllPlayers']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.games.v1management.events>['resetForAllPlayers']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.games.v1management.events>['resetForAllPlayers']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGamesV1managementEventsEventIdResetForAllPlayersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.games.v1management.events>['resetForAllPlayers']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.games.v1management.events>['resetForAllPlayers']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.games.v1management.events>['resetForAllPlayers']['post']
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
              ReturnType<typeof client.games.v1management.events>['resetForAllPlayers']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.games.v1management.events>['resetForAllPlayers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.games.v1management
          .events(params)
          .resetForAllPlayers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGamesV1managementLeaderboardsLeaderboardIdScoresResetKey() {
  return ['games', '/games/v1management/leaderboards/{leaderboardId}/scores/reset', 'POST'] as const
}

export function usePostGamesV1managementLeaderboardsLeaderboardIdScoresReset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.games.v1management.leaderboards>['scores']['reset']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1management.leaderboards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.games.v1management.leaderboards>['scores']['reset']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.games.v1management.leaderboards>['scores']['reset']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.games.v1management.leaderboards>['scores']['reset']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGamesV1managementLeaderboardsLeaderboardIdScoresResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.games.v1management.leaderboards>['scores']['reset']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.games.v1management.leaderboards>['scores']['reset']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.games.v1management.leaderboards>['scores']['reset']['post']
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
              ReturnType<typeof client.games.v1management.leaderboards>['scores']['reset']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.games.v1management.leaderboards>['scores']['reset']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.games.v1management
          .leaderboards(params)
          .scores.reset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGamesV1managementLeaderboardsLeaderboardIdScoresResetForAllPlayersKey() {
  return [
    'games',
    '/games/v1management/leaderboards/{leaderboardId}/scores/resetForAllPlayers',
    'POST',
  ] as const
}

export function usePostGamesV1managementLeaderboardsLeaderboardIdScoresResetForAllPlayers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.games.v1management.leaderboards
        >['scores']['resetForAllPlayers']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.games.v1management.leaderboards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.games.v1management.leaderboards
            >['scores']['resetForAllPlayers']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            typeof client.games.v1management.leaderboards
          >['scores']['resetForAllPlayers']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.games.v1management.leaderboards
          >['scores']['resetForAllPlayers']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostGamesV1managementLeaderboardsLeaderboardIdScoresResetForAllPlayersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.games.v1management.leaderboards
            >['scores']['resetForAllPlayers']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            typeof client.games.v1management.leaderboards
          >['scores']['resetForAllPlayers']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.games.v1management.leaderboards
          >['scores']['resetForAllPlayers']['post']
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
              ReturnType<
                typeof client.games.v1management.leaderboards
              >['scores']['resetForAllPlayers']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.games.v1management.leaderboards
              >['scores']['resetForAllPlayers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.games.v1management
          .leaderboards(params)
          .scores.resetForAllPlayers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGamesV1managementScoresResetKey() {
  return ['games', '/games/v1management/scores/reset', 'POST'] as const
}

export function usePostGamesV1managementScoresReset<
  TError = Exclude<
    Awaited<ReturnType<typeof client.games.v1management.scores.reset.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.games.v1management.scores.reset.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.games.v1management.scores.reset.post>[0]
      options?: Parameters<typeof client.games.v1management.scores.reset.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGamesV1managementScoresResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.games.v1management.scores.reset.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.games.v1management.scores.reset.post>[0]
        options?: Parameters<typeof client.games.v1management.scores.reset.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.games.v1management.scores.reset.post>[0]
            options?: Parameters<typeof client.games.v1management.scores.reset.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.games.v1management.scores.reset.post(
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

export function getPostGamesV1managementScoresResetAllForAllPlayersKey() {
  return ['games', '/games/v1management/scores/resetAllForAllPlayers', 'POST'] as const
}

export function usePostGamesV1managementScoresResetAllForAllPlayers<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.games.v1management.scores.resetAllForAllPlayers.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.games.v1management.scores.resetAllForAllPlayers.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.games.v1management.scores.resetAllForAllPlayers.post>[0]
      options?: Parameters<typeof client.games.v1management.scores.resetAllForAllPlayers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGamesV1managementScoresResetAllForAllPlayersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.games.v1management.scores.resetAllForAllPlayers.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.games.v1management.scores.resetAllForAllPlayers.post>[0]
        options?: Parameters<typeof client.games.v1management.scores.resetAllForAllPlayers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.games.v1management.scores.resetAllForAllPlayers.post>[0]
            options?: Parameters<
              typeof client.games.v1management.scores.resetAllForAllPlayers.post
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.games.v1management.scores.resetAllForAllPlayers.post(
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

export function getPostGamesV1managementScoresResetMultipleForAllPlayersKey() {
  return ['games', '/games/v1management/scores/resetMultipleForAllPlayers', 'POST'] as const
}

export function usePostGamesV1managementScoresResetMultipleForAllPlayers<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.games.v1management.scores.resetMultipleForAllPlayers.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.games.v1management.scores.resetMultipleForAllPlayers.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.games.v1management.scores.resetMultipleForAllPlayers.post>[0]
      options?: Parameters<
        typeof client.games.v1management.scores.resetMultipleForAllPlayers.post
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGamesV1managementScoresResetMultipleForAllPlayersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<typeof client.games.v1management.scores.resetMultipleForAllPlayers.post>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.games.v1management.scores.resetMultipleForAllPlayers.post>[0]
        options?: Parameters<
          typeof client.games.v1management.scores.resetMultipleForAllPlayers.post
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
              typeof client.games.v1management.scores.resetMultipleForAllPlayers.post
            >[0]
            options?: Parameters<
              typeof client.games.v1management.scores.resetMultipleForAllPlayers.post
            >[1]
          }
        },
      ) => {
        const { data, error } =
          await client.games.v1management.scores.resetMultipleForAllPlayers.post(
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
