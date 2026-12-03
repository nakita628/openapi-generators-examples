import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getFormatKey() {
  return ['{format}'] as const
}

export function getFormatPlayByPlaySeasonWeekHometeamQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayByPlay']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['PlayByPlay']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlay']>>>[0],
) {
  return [
    '{format}',
    '/{format}/PlayByPlay/{season}/{week}/{hometeam}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getFormatPlayByPlaySeasonWeekHometeamQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlay']>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlay']>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayByPlay']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['PlayByPlay']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlay']>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlay']>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlay']>>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatPlayByPlaySeasonWeekHometeamQueryKey>
  >({
    queryKey: getFormatPlayByPlaySeasonWeekHometeamQueryKey(params, params2, params3, params4),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .PlayByPlay(params2)(params3)(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatPlayByPlaySeasonWeekHometeam<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlay']>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlay']>>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['PlayByPlay']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['PlayByPlay']>>[0],
  params4: () => Parameters<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlay']>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlay']>>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatPlayByPlaySeasonWeekHometeamQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlay']>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatPlayByPlaySeasonWeekHometeamQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        params4(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getFormatPlayByPlayDeltaSeasonWeekMinutesQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayByPlayDelta']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['PlayByPlayDelta']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlayDelta']>>>[0],
) {
  return [
    '{format}',
    '/{format}/PlayByPlayDelta/{season}/{week}/{minutes}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getFormatPlayByPlayDeltaSeasonWeekMinutesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlayDelta']>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlayDelta']>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayByPlayDelta']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['PlayByPlayDelta']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlayDelta']>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlayDelta']>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlayDelta']>>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatPlayByPlayDeltaSeasonWeekMinutesQueryKey>
  >({
    queryKey: getFormatPlayByPlayDeltaSeasonWeekMinutesQueryKey(params, params2, params3, params4),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .PlayByPlayDelta(params2)(params3)(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatPlayByPlayDeltaSeasonWeekMinutes<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlayDelta']>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlayDelta']>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['PlayByPlayDelta']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['PlayByPlayDelta']>>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlayDelta']>>
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlayDelta']>>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatPlayByPlayDeltaSeasonWeekMinutesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlayDelta']>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatPlayByPlayDeltaSeasonWeekMinutesQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        params4(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getFormatSimulatedPlayByPlayNumberofplaysQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['SimulatedPlayByPlay']>[0],
) {
  return ['{format}', '/{format}/SimulatedPlayByPlay/{numberofplays}', params, params2] as const
}

export function getFormatSimulatedPlayByPlayNumberofplaysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['SimulatedPlayByPlay']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['SimulatedPlayByPlay']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['SimulatedPlayByPlay']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['SimulatedPlayByPlay']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['SimulatedPlayByPlay']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatSimulatedPlayByPlayNumberofplaysQueryKey>
  >({
    queryKey: getFormatSimulatedPlayByPlayNumberofplaysQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .SimulatedPlayByPlay(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatSimulatedPlayByPlayNumberofplays<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['SimulatedPlayByPlay']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['SimulatedPlayByPlay']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['SimulatedPlayByPlay']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['SimulatedPlayByPlay']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatSimulatedPlayByPlayNumberofplaysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['SimulatedPlayByPlay']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatSimulatedPlayByPlayNumberofplaysQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}
