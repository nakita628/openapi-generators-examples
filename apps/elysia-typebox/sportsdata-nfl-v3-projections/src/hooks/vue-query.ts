import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getFormatKey() {
  return ['{format}'] as const
}

export function getFormatDfsSlateOwnershipProjectionsBySlateIDSlateIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['DfsSlateOwnershipProjectionsBySlateID']>[0]
  >,
) {
  return [
    '{format}',
    '/{format}/DfsSlateOwnershipProjectionsBySlateID/{slateId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getFormatDfsSlateOwnershipProjectionsBySlateIDSlateIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['DfsSlateOwnershipProjectionsBySlateID']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['DfsSlateOwnershipProjectionsBySlateID']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getFormatDfsSlateOwnershipProjectionsBySlateIDSlateIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .DfsSlateOwnershipProjectionsBySlateID(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatDfsSlateOwnershipProjectionsBySlateIDSlateId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['DfsSlateOwnershipProjectionsBySlateID']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['DfsSlateOwnershipProjectionsBySlateID']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['DfsSlateOwnershipProjectionsBySlateID']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['DfsSlateOwnershipProjectionsBySlateID']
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
                  ReturnType<typeof client>['DfsSlateOwnershipProjectionsBySlateID']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatDfsSlateOwnershipProjectionsBySlateIDSlateIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['DfsSlateOwnershipProjectionsBySlateID']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getFormatDfsSlateOwnershipProjectionsBySlateIDSlateIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .DfsSlateOwnershipProjectionsBySlateID(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatDfsSlatesByDateDateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['DfsSlatesByDate']>[0]>,
) {
  return [
    '{format}',
    '/{format}/DfsSlatesByDate/{date}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getFormatDfsSlatesByDateDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['DfsSlatesByDate']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['DfsSlatesByDate']>['get']>[0],
) {
  return {
    queryKey: computed(() => getFormatDfsSlatesByDateDateQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .DfsSlatesByDate(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatDfsSlatesByDateDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['DfsSlatesByDate']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['DfsSlatesByDate']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['DfsSlatesByDate']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['DfsSlatesByDate']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['DfsSlatesByDate']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatDfsSlatesByDateDateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['DfsSlatesByDate']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFormatDfsSlatesByDateDateQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .DfsSlatesByDate(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatDfsSlatesByWeekSeasonWeekQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['DfsSlatesByWeek']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['DfsSlatesByWeek']>>[0]
  >,
) {
  return [
    '{format}',
    '/{format}/DfsSlatesByWeek/{season}/{week}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getFormatDfsSlatesByWeekSeasonWeekQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['DfsSlatesByWeek']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['DfsSlatesByWeek']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['DfsSlatesByWeek']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getFormatDfsSlatesByWeekSeasonWeekQueryKey(params, params2, params3)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .DfsSlatesByWeek(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatDfsSlatesByWeekSeasonWeek<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['DfsSlatesByWeek']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['DfsSlatesByWeek']>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['DfsSlatesByWeek']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['DfsSlatesByWeek']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client>['DfsSlatesByWeek']>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client>['DfsSlatesByWeek']>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatDfsSlatesByWeekSeasonWeekQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['DfsSlatesByWeek']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getFormatDfsSlatesByWeekSeasonWeekQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .DfsSlatesByWeek(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatFantasyDefenseProjectionsByGameSeasonWeekQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['FantasyDefenseProjectionsByGame']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['FantasyDefenseProjectionsByGame']>>[0]
  >,
) {
  return [
    '{format}',
    '/{format}/FantasyDefenseProjectionsByGame/{season}/{week}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getFormatFantasyDefenseProjectionsByGameSeasonWeekQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['FantasyDefenseProjectionsByGame']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['FantasyDefenseProjectionsByGame']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['FantasyDefenseProjectionsByGame']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getFormatFantasyDefenseProjectionsByGameSeasonWeekQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .FantasyDefenseProjectionsByGame(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatFantasyDefenseProjectionsByGameSeasonWeek<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['FantasyDefenseProjectionsByGame']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['FantasyDefenseProjectionsByGame']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['FantasyDefenseProjectionsByGame']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['FantasyDefenseProjectionsByGame']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['FantasyDefenseProjectionsByGame']>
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
                  ReturnType<ReturnType<typeof client>['FantasyDefenseProjectionsByGame']>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatFantasyDefenseProjectionsByGameSeasonWeekQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['FantasyDefenseProjectionsByGame']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getFormatFantasyDefenseProjectionsByGameSeasonWeekQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .FantasyDefenseProjectionsByGame(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatFantasyDefenseProjectionsBySeasonSeasonQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['FantasyDefenseProjectionsBySeason']>[0]
  >,
) {
  return [
    '{format}',
    '/{format}/FantasyDefenseProjectionsBySeason/{season}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getFormatFantasyDefenseProjectionsBySeasonSeasonQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['FantasyDefenseProjectionsBySeason']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['FantasyDefenseProjectionsBySeason']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getFormatFantasyDefenseProjectionsBySeasonSeasonQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .FantasyDefenseProjectionsBySeason(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatFantasyDefenseProjectionsBySeasonSeason<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['FantasyDefenseProjectionsBySeason']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['FantasyDefenseProjectionsBySeason']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['FantasyDefenseProjectionsBySeason']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['FantasyDefenseProjectionsBySeason']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['FantasyDefenseProjectionsBySeason']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatFantasyDefenseProjectionsBySeasonSeasonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['FantasyDefenseProjectionsBySeason']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getFormatFantasyDefenseProjectionsBySeasonSeasonQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .FantasyDefenseProjectionsBySeason(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatIdpPlayerGameProjectionStatsByPlayerIDSeasonWeekPlayeridQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['IdpPlayerGameProjectionStatsByPlayerID']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['IdpPlayerGameProjectionStatsByPlayerID']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['IdpPlayerGameProjectionStatsByPlayerID']>>
    >[0]
  >,
) {
  return [
    '{format}',
    '/{format}/IdpPlayerGameProjectionStatsByPlayerID/{season}/{week}/{playerid}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getFormatIdpPlayerGameProjectionStatsByPlayerIDSeasonWeekPlayeridQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['IdpPlayerGameProjectionStatsByPlayerID']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['IdpPlayerGameProjectionStatsByPlayerID']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['IdpPlayerGameProjectionStatsByPlayerID']>>
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client>['IdpPlayerGameProjectionStatsByPlayerID']>>
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getFormatIdpPlayerGameProjectionStatsByPlayerIDSeasonWeekPlayeridQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .IdpPlayerGameProjectionStatsByPlayerID(toValue(params2))(toValue(params3))(
          toValue(params4),
        )
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatIdpPlayerGameProjectionStatsByPlayerIDSeasonWeekPlayerid<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['IdpPlayerGameProjectionStatsByPlayerID']>
          >
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['IdpPlayerGameProjectionStatsByPlayerID']>
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['IdpPlayerGameProjectionStatsByPlayerID']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['IdpPlayerGameProjectionStatsByPlayerID']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['IdpPlayerGameProjectionStatsByPlayerID']>>
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client>['IdpPlayerGameProjectionStatsByPlayerID']>
                  >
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
                  ReturnType<
                    ReturnType<ReturnType<typeof client>['IdpPlayerGameProjectionStatsByPlayerID']>
                  >
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getFormatIdpPlayerGameProjectionStatsByPlayerIDSeasonWeekPlayeridQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['IdpPlayerGameProjectionStatsByPlayerID']>>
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
        getFormatIdpPlayerGameProjectionStatsByPlayerIDSeasonWeekPlayeridQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .IdpPlayerGameProjectionStatsByPlayerID(toValue(params2))(toValue(params3))(
            toValue(params4),
          )
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatIdpPlayerGameProjectionStatsByTeamSeasonWeekTeamQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['IdpPlayerGameProjectionStatsByTeam']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['IdpPlayerGameProjectionStatsByTeam']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['IdpPlayerGameProjectionStatsByTeam']>>
    >[0]
  >,
) {
  return [
    '{format}',
    '/{format}/IdpPlayerGameProjectionStatsByTeam/{season}/{week}/{team}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getFormatIdpPlayerGameProjectionStatsByTeamSeasonWeekTeamQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['IdpPlayerGameProjectionStatsByTeam']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['IdpPlayerGameProjectionStatsByTeam']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['IdpPlayerGameProjectionStatsByTeam']>>
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client>['IdpPlayerGameProjectionStatsByTeam']>>
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getFormatIdpPlayerGameProjectionStatsByTeamSeasonWeekTeamQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .IdpPlayerGameProjectionStatsByTeam(toValue(params2))(toValue(params3))(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatIdpPlayerGameProjectionStatsByTeamSeasonWeekTeam<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['IdpPlayerGameProjectionStatsByTeam']>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['IdpPlayerGameProjectionStatsByTeam']>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['IdpPlayerGameProjectionStatsByTeam']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['IdpPlayerGameProjectionStatsByTeam']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['IdpPlayerGameProjectionStatsByTeam']>>
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client>['IdpPlayerGameProjectionStatsByTeam']>
                  >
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
                  ReturnType<
                    ReturnType<ReturnType<typeof client>['IdpPlayerGameProjectionStatsByTeam']>
                  >
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatIdpPlayerGameProjectionStatsByTeamSeasonWeekTeamQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['IdpPlayerGameProjectionStatsByTeam']>>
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
        getFormatIdpPlayerGameProjectionStatsByTeamSeasonWeekTeamQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .IdpPlayerGameProjectionStatsByTeam(toValue(params2))(toValue(params3))(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatIdpPlayerGameProjectionStatsByWeekSeasonWeekQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['IdpPlayerGameProjectionStatsByWeek']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['IdpPlayerGameProjectionStatsByWeek']>>[0]
  >,
) {
  return [
    '{format}',
    '/{format}/IdpPlayerGameProjectionStatsByWeek/{season}/{week}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getFormatIdpPlayerGameProjectionStatsByWeekSeasonWeekQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['IdpPlayerGameProjectionStatsByWeek']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['IdpPlayerGameProjectionStatsByWeek']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['IdpPlayerGameProjectionStatsByWeek']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getFormatIdpPlayerGameProjectionStatsByWeekSeasonWeekQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .IdpPlayerGameProjectionStatsByWeek(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatIdpPlayerGameProjectionStatsByWeekSeasonWeek<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['IdpPlayerGameProjectionStatsByWeek']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['IdpPlayerGameProjectionStatsByWeek']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['IdpPlayerGameProjectionStatsByWeek']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['IdpPlayerGameProjectionStatsByWeek']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['IdpPlayerGameProjectionStatsByWeek']>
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
                  ReturnType<ReturnType<typeof client>['IdpPlayerGameProjectionStatsByWeek']>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatIdpPlayerGameProjectionStatsByWeekSeasonWeekQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['IdpPlayerGameProjectionStatsByWeek']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getFormatIdpPlayerGameProjectionStatsByWeekSeasonWeekQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .IdpPlayerGameProjectionStatsByWeek(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatInjuredPlayersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
) {
  return ['{format}', '/{format}/InjuredPlayers', toValue(params)] as const
}

export function getFormatInjuredPlayersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['InjuredPlayers']['get']>[0],
) {
  return {
    queryKey: computed(() => getFormatInjuredPlayersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).InjuredPlayers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFormatInjuredPlayers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['InjuredPlayers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['InjuredPlayers']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['InjuredPlayers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['InjuredPlayers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatInjuredPlayersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['InjuredPlayers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFormatInjuredPlayersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).InjuredPlayers.get({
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

export function getFormatPlayerGameProjectionStatsByPlayerIDSeasonWeekPlayeridQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['PlayerGameProjectionStatsByPlayerID']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByPlayerID']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByPlayerID']>>
    >[0]
  >,
) {
  return [
    '{format}',
    '/{format}/PlayerGameProjectionStatsByPlayerID/{season}/{week}/{playerid}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getFormatPlayerGameProjectionStatsByPlayerIDSeasonWeekPlayeridQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['PlayerGameProjectionStatsByPlayerID']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByPlayerID']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByPlayerID']>>
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByPlayerID']>>
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getFormatPlayerGameProjectionStatsByPlayerIDSeasonWeekPlayeridQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .PlayerGameProjectionStatsByPlayerID(toValue(params2))(toValue(params3))(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatPlayerGameProjectionStatsByPlayerIDSeasonWeekPlayerid<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByPlayerID']>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByPlayerID']>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['PlayerGameProjectionStatsByPlayerID']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByPlayerID']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByPlayerID']>>
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByPlayerID']>
                  >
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
                  ReturnType<
                    ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByPlayerID']>
                  >
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatPlayerGameProjectionStatsByPlayerIDSeasonWeekPlayeridQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByPlayerID']>>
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
        getFormatPlayerGameProjectionStatsByPlayerIDSeasonWeekPlayeridQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .PlayerGameProjectionStatsByPlayerID(toValue(params2))(toValue(params3))(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatPlayerGameProjectionStatsByTeamSeasonWeekTeamQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['PlayerGameProjectionStatsByTeam']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByTeam']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByTeam']>>
    >[0]
  >,
) {
  return [
    '{format}',
    '/{format}/PlayerGameProjectionStatsByTeam/{season}/{week}/{team}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getFormatPlayerGameProjectionStatsByTeamSeasonWeekTeamQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['PlayerGameProjectionStatsByTeam']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByTeam']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByTeam']>>
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByTeam']>>
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getFormatPlayerGameProjectionStatsByTeamSeasonWeekTeamQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .PlayerGameProjectionStatsByTeam(toValue(params2))(toValue(params3))(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatPlayerGameProjectionStatsByTeamSeasonWeekTeam<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByTeam']>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByTeam']>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['PlayerGameProjectionStatsByTeam']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByTeam']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByTeam']>>
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByTeam']>
                  >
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
                  ReturnType<
                    ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByTeam']>
                  >
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatPlayerGameProjectionStatsByTeamSeasonWeekTeamQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByTeam']>>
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
        getFormatPlayerGameProjectionStatsByTeamSeasonWeekTeamQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .PlayerGameProjectionStatsByTeam(toValue(params2))(toValue(params3))(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatPlayerGameProjectionStatsByWeekSeasonWeekQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['PlayerGameProjectionStatsByWeek']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByWeek']>>[0]
  >,
) {
  return [
    '{format}',
    '/{format}/PlayerGameProjectionStatsByWeek/{season}/{week}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getFormatPlayerGameProjectionStatsByWeekSeasonWeekQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['PlayerGameProjectionStatsByWeek']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByWeek']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByWeek']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getFormatPlayerGameProjectionStatsByWeekSeasonWeekQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .PlayerGameProjectionStatsByWeek(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatPlayerGameProjectionStatsByWeekSeasonWeek<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByWeek']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByWeek']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['PlayerGameProjectionStatsByWeek']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByWeek']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByWeek']>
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
                  ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByWeek']>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatPlayerGameProjectionStatsByWeekSeasonWeekQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByWeek']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getFormatPlayerGameProjectionStatsByWeekSeasonWeekQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .PlayerGameProjectionStatsByWeek(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatPlayerSeasonProjectionStatsSeasonQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['PlayerSeasonProjectionStats']>[0]
  >,
) {
  return [
    '{format}',
    '/{format}/PlayerSeasonProjectionStats/{season}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getFormatPlayerSeasonProjectionStatsSeasonQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['PlayerSeasonProjectionStats']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStats']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getFormatPlayerSeasonProjectionStatsSeasonQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .PlayerSeasonProjectionStats(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatPlayerSeasonProjectionStatsSeason<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStats']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStats']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['PlayerSeasonProjectionStats']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStats']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStats']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatPlayerSeasonProjectionStatsSeasonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStats']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFormatPlayerSeasonProjectionStatsSeasonQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .PlayerSeasonProjectionStats(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatPlayerSeasonProjectionStatsByPlayerIDSeasonPlayeridQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['PlayerSeasonProjectionStatsByPlayerID']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByPlayerID']>>[0]
  >,
) {
  return [
    '{format}',
    '/{format}/PlayerSeasonProjectionStatsByPlayerID/{season}/{playerid}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getFormatPlayerSeasonProjectionStatsByPlayerIDSeasonPlayeridQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['PlayerSeasonProjectionStatsByPlayerID']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByPlayerID']>>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByPlayerID']>
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getFormatPlayerSeasonProjectionStatsByPlayerIDSeasonPlayeridQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .PlayerSeasonProjectionStatsByPlayerID(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatPlayerSeasonProjectionStatsByPlayerIDSeasonPlayerid<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByPlayerID']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByPlayerID']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['PlayerSeasonProjectionStatsByPlayerID']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByPlayerID']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByPlayerID']>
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
                  ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByPlayerID']>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatPlayerSeasonProjectionStatsByPlayerIDSeasonPlayeridQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByPlayerID']>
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
        getFormatPlayerSeasonProjectionStatsByPlayerIDSeasonPlayeridQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .PlayerSeasonProjectionStatsByPlayerID(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatPlayerSeasonProjectionStatsByTeamSeasonTeamQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['PlayerSeasonProjectionStatsByTeam']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByTeam']>>[0]
  >,
) {
  return [
    '{format}',
    '/{format}/PlayerSeasonProjectionStatsByTeam/{season}/{team}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getFormatPlayerSeasonProjectionStatsByTeamSeasonTeamQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['PlayerSeasonProjectionStatsByTeam']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByTeam']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByTeam']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getFormatPlayerSeasonProjectionStatsByTeamSeasonTeamQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .PlayerSeasonProjectionStatsByTeam(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatPlayerSeasonProjectionStatsByTeamSeasonTeam<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByTeam']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByTeam']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['PlayerSeasonProjectionStatsByTeam']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByTeam']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByTeam']>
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
                  ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByTeam']>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatPlayerSeasonProjectionStatsByTeamSeasonTeamQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByTeam']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getFormatPlayerSeasonProjectionStatsByTeamSeasonTeamQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .PlayerSeasonProjectionStatsByTeam(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatUpcomingDfsSlateOwnershipProjectionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
) {
  return ['{format}', '/{format}/UpcomingDfsSlateOwnershipProjections', toValue(params)] as const
}

export function getFormatUpcomingDfsSlateOwnershipProjectionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['UpcomingDfsSlateOwnershipProjections']['get']>[0],
) {
  return {
    queryKey: computed(() => getFormatUpcomingDfsSlateOwnershipProjectionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(
        toValue(params),
      ).UpcomingDfsSlateOwnershipProjections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFormatUpcomingDfsSlateOwnershipProjections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['UpcomingDfsSlateOwnershipProjections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client>['UpcomingDfsSlateOwnershipProjections']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client>['UpcomingDfsSlateOwnershipProjections']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client>['UpcomingDfsSlateOwnershipProjections']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatUpcomingDfsSlateOwnershipProjectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client>['UpcomingDfsSlateOwnershipProjections']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFormatUpcomingDfsSlateOwnershipProjectionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(
          toValue(params),
        ).UpcomingDfsSlateOwnershipProjections.get({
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
