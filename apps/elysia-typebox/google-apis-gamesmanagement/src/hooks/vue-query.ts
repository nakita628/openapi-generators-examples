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

export function getPostGamesV1managementAchievementsResetMutationKey() {
  return ['games', '/games/v1management/achievements/reset', 'POST'] as const
}

export function getPostGamesV1managementAchievementsResetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.games.v1management.achievements.reset.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.games.v1management.achievements.reset.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.games.v1management.achievements.reset.post>[0]
      options?: Parameters<typeof client.games.v1management.achievements.reset.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGamesV1managementAchievementsResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.games.v1management.achievements.reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGamesV1managementAchievementsReset<
  TError = Exclude<
    Awaited<ReturnType<typeof client.games.v1management.achievements.reset.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.games.v1management.achievements.reset.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.games.v1management.achievements.reset.post>[0]
            options?: Parameters<typeof client.games.v1management.achievements.reset.post>[1]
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
  const mutationDefaults = getPostGamesV1managementAchievementsResetMutationOptions<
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

export function getPostGamesV1managementAchievementsResetAllForAllPlayersMutationKey() {
  return ['games', '/games/v1management/achievements/resetAllForAllPlayers', 'POST'] as const
}

export function getPostGamesV1managementAchievementsResetAllForAllPlayersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.games.v1management.achievements.resetAllForAllPlayers.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.games.v1management.achievements.resetAllForAllPlayers.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.games.v1management.achievements.resetAllForAllPlayers.post>[0]
      options?: Parameters<
        typeof client.games.v1management.achievements.resetAllForAllPlayers.post
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGamesV1managementAchievementsResetAllForAllPlayersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } =
        await client.games.v1management.achievements.resetAllForAllPlayers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGamesV1managementAchievementsResetAllForAllPlayers<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.games.v1management.achievements.resetAllForAllPlayers.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.games.v1management.achievements.resetAllForAllPlayers.post>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              typeof client.games.v1management.achievements.resetAllForAllPlayers.post
            >[0]
            options?: Parameters<
              typeof client.games.v1management.achievements.resetAllForAllPlayers.post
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
  const mutationDefaults = getPostGamesV1managementAchievementsResetAllForAllPlayersMutationOptions<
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

export function getPostGamesV1managementAchievementsResetMultipleForAllPlayersMutationKey() {
  return ['games', '/games/v1management/achievements/resetMultipleForAllPlayers', 'POST'] as const
}

export function getPostGamesV1managementAchievementsResetMultipleForAllPlayersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.games.v1management.achievements.resetMultipleForAllPlayers.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<typeof client.games.v1management.achievements.resetMultipleForAllPlayers.post>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        typeof client.games.v1management.achievements.resetMultipleForAllPlayers.post
      >[0]
      options?: Parameters<
        typeof client.games.v1management.achievements.resetMultipleForAllPlayers.post
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGamesV1managementAchievementsResetMultipleForAllPlayersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } =
        await client.games.v1management.achievements.resetMultipleForAllPlayers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGamesV1managementAchievementsResetMultipleForAllPlayers<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.games.v1management.achievements.resetMultipleForAllPlayers.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                typeof client.games.v1management.achievements.resetMultipleForAllPlayers.post
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              typeof client.games.v1management.achievements.resetMultipleForAllPlayers.post
            >[0]
            options?: Parameters<
              typeof client.games.v1management.achievements.resetMultipleForAllPlayers.post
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
    getPostGamesV1managementAchievementsResetMultipleForAllPlayersMutationOptions<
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

export function getPostGamesV1managementAchievementsAchievementIdResetMutationKey() {
  return ['games', '/games/v1management/achievements/{achievementId}/reset', 'POST'] as const
}

export function getPostGamesV1managementAchievementsAchievementIdResetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.games.v1management.achievements>['reset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.games.v1management.achievements>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.games.v1management.achievements>['reset']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.games.v1management.achievements>['reset']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.games.v1management.achievements>['reset']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGamesV1managementAchievementsAchievementIdResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.games.v1management
        .achievements(toValue(params))
        .reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGamesV1managementAchievementsAchievementIdReset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.games.v1management.achievements>['reset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1management.achievements>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.games.v1management.achievements>['reset']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.games.v1management.achievements>['reset']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.games.v1management.achievements>['reset']['post']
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
  const mutationDefaults = getPostGamesV1managementAchievementsAchievementIdResetMutationOptions<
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

export function getPostGamesV1managementAchievementsAchievementIdResetForAllPlayersMutationKey() {
  return [
    'games',
    '/games/v1management/achievements/{achievementId}/resetForAllPlayers',
    'POST',
  ] as const
}

export function getPostGamesV1managementAchievementsAchievementIdResetForAllPlayersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.games.v1management.achievements>['resetForAllPlayers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.games.v1management.achievements>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.games.v1management.achievements>['resetForAllPlayers']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.games.v1management.achievements>['resetForAllPlayers']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.games.v1management.achievements>['resetForAllPlayers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGamesV1managementAchievementsAchievementIdResetForAllPlayersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.games.v1management
        .achievements(toValue(params))
        .resetForAllPlayers.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1management.achievements>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.games.v1management.achievements
                >['resetForAllPlayers']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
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
    getPostGamesV1managementAchievementsAchievementIdResetForAllPlayersMutationOptions<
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

export function getGamesV1managementApplicationsApplicationIdPlayersHiddenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1management.applications>[0]>,
  options?: Parameters<
    ReturnType<typeof client.games.v1management.applications>['players']['hidden']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'games',
    '/games/v1management/applications/{applicationId}/players/hidden',
    toValue(params),
    keyArgs,
  ] as const
}

export function getGamesV1managementApplicationsApplicationIdPlayersHiddenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1management.applications>[0]>,
  options?: Parameters<
    ReturnType<typeof client.games.v1management.applications>['players']['hidden']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGamesV1managementApplicationsApplicationIdPlayersHiddenQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.games.v1management
        .applications(toValue(params))
        .players.hidden.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGamesV1managementApplicationsApplicationIdPlayersHidden<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.games.v1management.applications>['players']['hidden']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.games.v1management.applications>['players']['hidden']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1management.applications>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.games.v1management.applications
                >['players']['hidden']['get']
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
                  typeof client.games.v1management.applications
                >['players']['hidden']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGamesV1managementApplicationsApplicationIdPlayersHiddenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.games.v1management.applications>['players']['hidden']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGamesV1managementApplicationsApplicationIdPlayersHiddenQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.games.v1management
          .applications(toValue(params))
          .players.hidden.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostGamesV1managementApplicationsApplicationIdPlayersHiddenPlayerIdMutationKey() {
  return [
    'games',
    '/games/v1management/applications/{applicationId}/players/hidden/{playerId}',
    'POST',
  ] as const
}

export function getPostGamesV1managementApplicationsApplicationIdPlayersHiddenPlayerIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1management.applications>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.games.v1management.applications>['players']['hidden']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostGamesV1managementApplicationsApplicationIdPlayersHiddenPlayerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.games.v1management
        .applications(toValue(params))
        .players.hidden(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1management.applications>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.games.v1management.applications>['players']['hidden']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostGamesV1managementApplicationsApplicationIdPlayersHiddenPlayerIdMutationOptions<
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

export function getDeleteGamesV1managementApplicationsApplicationIdPlayersHiddenPlayerIdMutationKey() {
  return [
    'games',
    '/games/v1management/applications/{applicationId}/players/hidden/{playerId}',
    'DELETE',
  ] as const
}

export function getDeleteGamesV1managementApplicationsApplicationIdPlayersHiddenPlayerIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1management.applications>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.games.v1management.applications>['players']['hidden']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteGamesV1managementApplicationsApplicationIdPlayersHiddenPlayerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.games.v1management
        .applications(toValue(params))
        .players.hidden(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1management.applications>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.games.v1management.applications>['players']['hidden']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getDeleteGamesV1managementApplicationsApplicationIdPlayersHiddenPlayerIdMutationOptions<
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

export function getPostGamesV1managementEventsResetMutationKey() {
  return ['games', '/games/v1management/events/reset', 'POST'] as const
}

export function getPostGamesV1managementEventsResetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.games.v1management.events.reset.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.games.v1management.events.reset.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.games.v1management.events.reset.post>[0]
      options?: Parameters<typeof client.games.v1management.events.reset.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGamesV1managementEventsResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.games.v1management.events.reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGamesV1managementEventsReset<
  TError = Exclude<
    Awaited<ReturnType<typeof client.games.v1management.events.reset.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.games.v1management.events.reset.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.games.v1management.events.reset.post>[0]
            options?: Parameters<typeof client.games.v1management.events.reset.post>[1]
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
  const mutationDefaults = getPostGamesV1managementEventsResetMutationOptions<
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

export function getPostGamesV1managementEventsResetAllForAllPlayersMutationKey() {
  return ['games', '/games/v1management/events/resetAllForAllPlayers', 'POST'] as const
}

export function getPostGamesV1managementEventsResetAllForAllPlayersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.games.v1management.events.resetAllForAllPlayers.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.games.v1management.events.resetAllForAllPlayers.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.games.v1management.events.resetAllForAllPlayers.post>[0]
      options?: Parameters<typeof client.games.v1management.events.resetAllForAllPlayers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGamesV1managementEventsResetAllForAllPlayersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.games.v1management.events.resetAllForAllPlayers.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostGamesV1managementEventsResetAllForAllPlayers<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.games.v1management.events.resetAllForAllPlayers.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.games.v1management.events.resetAllForAllPlayers.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.games.v1management.events.resetAllForAllPlayers.post>[0]
            options?: Parameters<
              typeof client.games.v1management.events.resetAllForAllPlayers.post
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
  const mutationDefaults = getPostGamesV1managementEventsResetAllForAllPlayersMutationOptions<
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

export function getPostGamesV1managementEventsResetMultipleForAllPlayersMutationKey() {
  return ['games', '/games/v1management/events/resetMultipleForAllPlayers', 'POST'] as const
}

export function getPostGamesV1managementEventsResetMultipleForAllPlayersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.games.v1management.events.resetMultipleForAllPlayers.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.games.v1management.events.resetMultipleForAllPlayers.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.games.v1management.events.resetMultipleForAllPlayers.post>[0]
      options?: Parameters<
        typeof client.games.v1management.events.resetMultipleForAllPlayers.post
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGamesV1managementEventsResetMultipleForAllPlayersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } =
        await client.games.v1management.events.resetMultipleForAllPlayers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGamesV1managementEventsResetMultipleForAllPlayers<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.games.v1management.events.resetMultipleForAllPlayers.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.games.v1management.events.resetMultipleForAllPlayers.post>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              typeof client.games.v1management.events.resetMultipleForAllPlayers.post
            >[0]
            options?: Parameters<
              typeof client.games.v1management.events.resetMultipleForAllPlayers.post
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
  const mutationDefaults = getPostGamesV1managementEventsResetMultipleForAllPlayersMutationOptions<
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

export function getPostGamesV1managementEventsEventIdResetMutationKey() {
  return ['games', '/games/v1management/events/{eventId}/reset', 'POST'] as const
}

export function getPostGamesV1managementEventsEventIdResetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.games.v1management.events>['reset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.games.v1management.events>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.games.v1management.events>['reset']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.games.v1management.events>['reset']['post']>[0]
      options?: Parameters<ReturnType<typeof client.games.v1management.events>['reset']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGamesV1managementEventsEventIdResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.games.v1management
        .events(toValue(params))
        .reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGamesV1managementEventsEventIdReset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.games.v1management.events>['reset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1management.events>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.games.v1management.events>['reset']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.games.v1management.events>['reset']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.games.v1management.events>['reset']['post']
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
  const mutationDefaults = getPostGamesV1managementEventsEventIdResetMutationOptions<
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

export function getPostGamesV1managementEventsEventIdResetForAllPlayersMutationKey() {
  return ['games', '/games/v1management/events/{eventId}/resetForAllPlayers', 'POST'] as const
}

export function getPostGamesV1managementEventsEventIdResetForAllPlayersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.games.v1management.events>['resetForAllPlayers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.games.v1management.events>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.games.v1management.events>['resetForAllPlayers']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.games.v1management.events>['resetForAllPlayers']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.games.v1management.events>['resetForAllPlayers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGamesV1managementEventsEventIdResetForAllPlayersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.games.v1management
        .events(toValue(params))
        .resetForAllPlayers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGamesV1managementEventsEventIdResetForAllPlayers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.games.v1management.events>['resetForAllPlayers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1management.events>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.games.v1management.events>['resetForAllPlayers']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.games.v1management.events>['resetForAllPlayers']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.games.v1management.events>['resetForAllPlayers']['post']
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
  const mutationDefaults = getPostGamesV1managementEventsEventIdResetForAllPlayersMutationOptions<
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

export function getPostGamesV1managementLeaderboardsLeaderboardIdScoresResetMutationKey() {
  return ['games', '/games/v1management/leaderboards/{leaderboardId}/scores/reset', 'POST'] as const
}

export function getPostGamesV1managementLeaderboardsLeaderboardIdScoresResetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.games.v1management.leaderboards>['scores']['reset']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.games.v1management.leaderboards>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.games.v1management.leaderboards>['scores']['reset']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.games.v1management.leaderboards>['scores']['reset']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.games.v1management.leaderboards>['scores']['reset']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGamesV1managementLeaderboardsLeaderboardIdScoresResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.games.v1management
        .leaderboards(toValue(params))
        .scores.reset.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1management.leaderboards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.games.v1management.leaderboards>['scores']['reset']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.games.v1management.leaderboards>['scores']['reset']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.games.v1management.leaderboards>['scores']['reset']['post']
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
    getPostGamesV1managementLeaderboardsLeaderboardIdScoresResetMutationOptions<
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

export function getPostGamesV1managementLeaderboardsLeaderboardIdScoresResetForAllPlayersMutationKey() {
  return [
    'games',
    '/games/v1management/leaderboards/{leaderboardId}/scores/resetForAllPlayers',
    'POST',
  ] as const
}

export function getPostGamesV1managementLeaderboardsLeaderboardIdScoresResetForAllPlayersMutationOptions<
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
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.games.v1management.leaderboards>[0]>) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostGamesV1managementLeaderboardsLeaderboardIdScoresResetForAllPlayersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.games.v1management
        .leaderboards(toValue(params))
        .scores.resetForAllPlayers.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.games.v1management.leaderboards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostGamesV1managementLeaderboardsLeaderboardIdScoresResetForAllPlayersMutationOptions<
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

export function getPostGamesV1managementScoresResetMutationKey() {
  return ['games', '/games/v1management/scores/reset', 'POST'] as const
}

export function getPostGamesV1managementScoresResetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.games.v1management.scores.reset.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.games.v1management.scores.reset.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.games.v1management.scores.reset.post>[0]
      options?: Parameters<typeof client.games.v1management.scores.reset.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGamesV1managementScoresResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.games.v1management.scores.reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGamesV1managementScoresReset<
  TError = Exclude<
    Awaited<ReturnType<typeof client.games.v1management.scores.reset.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.games.v1management.scores.reset.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.games.v1management.scores.reset.post>[0]
            options?: Parameters<typeof client.games.v1management.scores.reset.post>[1]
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
  const mutationDefaults = getPostGamesV1managementScoresResetMutationOptions<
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

export function getPostGamesV1managementScoresResetAllForAllPlayersMutationKey() {
  return ['games', '/games/v1management/scores/resetAllForAllPlayers', 'POST'] as const
}

export function getPostGamesV1managementScoresResetAllForAllPlayersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.games.v1management.scores.resetAllForAllPlayers.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.games.v1management.scores.resetAllForAllPlayers.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.games.v1management.scores.resetAllForAllPlayers.post>[0]
      options?: Parameters<typeof client.games.v1management.scores.resetAllForAllPlayers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGamesV1managementScoresResetAllForAllPlayersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.games.v1management.scores.resetAllForAllPlayers.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostGamesV1managementScoresResetAllForAllPlayers<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.games.v1management.scores.resetAllForAllPlayers.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.games.v1management.scores.resetAllForAllPlayers.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.games.v1management.scores.resetAllForAllPlayers.post>[0]
            options?: Parameters<
              typeof client.games.v1management.scores.resetAllForAllPlayers.post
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
  const mutationDefaults = getPostGamesV1managementScoresResetAllForAllPlayersMutationOptions<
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

export function getPostGamesV1managementScoresResetMultipleForAllPlayersMutationKey() {
  return ['games', '/games/v1management/scores/resetMultipleForAllPlayers', 'POST'] as const
}

export function getPostGamesV1managementScoresResetMultipleForAllPlayersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.games.v1management.scores.resetMultipleForAllPlayers.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.games.v1management.scores.resetMultipleForAllPlayers.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.games.v1management.scores.resetMultipleForAllPlayers.post>[0]
      options?: Parameters<
        typeof client.games.v1management.scores.resetMultipleForAllPlayers.post
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGamesV1managementScoresResetMultipleForAllPlayersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } =
        await client.games.v1management.scores.resetMultipleForAllPlayers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGamesV1managementScoresResetMultipleForAllPlayers<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.games.v1management.scores.resetMultipleForAllPlayers.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.games.v1management.scores.resetMultipleForAllPlayers.post>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              typeof client.games.v1management.scores.resetMultipleForAllPlayers.post
            >[0]
            options?: Parameters<
              typeof client.games.v1management.scores.resetMultipleForAllPlayers.post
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
  const mutationDefaults = getPostGamesV1managementScoresResetMultipleForAllPlayersMutationOptions<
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
