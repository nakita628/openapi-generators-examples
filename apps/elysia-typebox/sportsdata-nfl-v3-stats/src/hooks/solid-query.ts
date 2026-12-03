import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getFormatKey() {
  return ['{format}'] as const
}

export function getFormatActiveBoxScoresQueryKey(params: Parameters<typeof client>[0]) {
  return ['{format}', '/{format}/ActiveBoxScores', params] as const
}

export function getFormatActiveBoxScoresQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['ActiveBoxScores']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['ActiveBoxScores']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['ActiveBoxScores']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['ActiveBoxScores']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatActiveBoxScoresQueryKey>
  >({
    queryKey: getFormatActiveBoxScoresQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).ActiveBoxScores.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFormatActiveBoxScores<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['ActiveBoxScores']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['ActiveBoxScores']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['ActiveBoxScores']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatActiveBoxScoresQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['ActiveBoxScores']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatActiveBoxScoresQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFormatAllTeamsQueryKey(params: Parameters<typeof client>[0]) {
  return ['{format}', '/{format}/AllTeams', params] as const
}

export function getFormatAllTeamsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['AllTeams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['AllTeams']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['AllTeams']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['AllTeams']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatAllTeamsQueryKey>
  >({
    queryKey: getFormatAllTeamsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).AllTeams.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFormatAllTeams<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['AllTeams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['AllTeams']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['AllTeams']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatAllTeamsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['AllTeams']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFormatAllTeamsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getFormatAreAnyGamesInProgressQueryKey(params: Parameters<typeof client>[0]) {
  return ['{format}', '/{format}/AreAnyGamesInProgress', params] as const
}

export function getFormatAreAnyGamesInProgressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['AreAnyGamesInProgress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['AreAnyGamesInProgress']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['AreAnyGamesInProgress']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['AreAnyGamesInProgress']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatAreAnyGamesInProgressQueryKey>
  >({
    queryKey: getFormatAreAnyGamesInProgressQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).AreAnyGamesInProgress.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFormatAreAnyGamesInProgress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['AreAnyGamesInProgress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['AreAnyGamesInProgress']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['AreAnyGamesInProgress']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatAreAnyGamesInProgressQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['AreAnyGamesInProgress']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatAreAnyGamesInProgressQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFormatBoxScoreSeasonWeekHometeamQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['BoxScore']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['BoxScore']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client>['BoxScore']>>>[0],
) {
  return [
    '{format}',
    '/{format}/BoxScore/{season}/{week}/{hometeam}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getFormatBoxScoreSeasonWeekHometeamQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['BoxScore']>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['BoxScore']>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['BoxScore']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['BoxScore']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client>['BoxScore']>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['BoxScore']>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['BoxScore']>>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatBoxScoreSeasonWeekHometeamQueryKey>
  >({
    queryKey: getFormatBoxScoreSeasonWeekHometeamQueryKey(params, params2, params3, params4),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .BoxScore(params2)(params3)(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatBoxScoreSeasonWeekHometeam<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['BoxScore']>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['BoxScore']>>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['BoxScore']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['BoxScore']>>[0],
  params4: () => Parameters<ReturnType<ReturnType<ReturnType<typeof client>['BoxScore']>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['BoxScore']>>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatBoxScoreSeasonWeekHometeamQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['BoxScore']>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatBoxScoreSeasonWeekHometeamQueryOptions<TData, TError>(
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

export function getFormatBoxScoreByScoreIDV3ScoreidQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['BoxScoreByScoreIDV3']>[0],
) {
  return ['{format}', '/{format}/BoxScoreByScoreIDV3/{scoreid}', params, params2] as const
}

export function getFormatBoxScoreByScoreIDV3ScoreidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['BoxScoreByScoreIDV3']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['BoxScoreByScoreIDV3']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['BoxScoreByScoreIDV3']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['BoxScoreByScoreIDV3']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['BoxScoreByScoreIDV3']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatBoxScoreByScoreIDV3ScoreidQueryKey>
  >({
    queryKey: getFormatBoxScoreByScoreIDV3ScoreidQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .BoxScoreByScoreIDV3(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatBoxScoreByScoreIDV3Scoreid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['BoxScoreByScoreIDV3']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['BoxScoreByScoreIDV3']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['BoxScoreByScoreIDV3']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['BoxScoreByScoreIDV3']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatBoxScoreByScoreIDV3ScoreidQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['BoxScoreByScoreIDV3']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatBoxScoreByScoreIDV3ScoreidQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getFormatBoxScoreV3SeasonWeekHometeamQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['BoxScoreV3']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['BoxScoreV3']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client>['BoxScoreV3']>>>[0],
) {
  return [
    '{format}',
    '/{format}/BoxScoreV3/{season}/{week}/{hometeam}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getFormatBoxScoreV3SeasonWeekHometeamQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['BoxScoreV3']>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['BoxScoreV3']>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['BoxScoreV3']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['BoxScoreV3']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client>['BoxScoreV3']>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['BoxScoreV3']>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['BoxScoreV3']>>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatBoxScoreV3SeasonWeekHometeamQueryKey>
  >({
    queryKey: getFormatBoxScoreV3SeasonWeekHometeamQueryKey(params, params2, params3, params4),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .BoxScoreV3(params2)(params3)(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatBoxScoreV3SeasonWeekHometeam<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['BoxScoreV3']>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['BoxScoreV3']>>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['BoxScoreV3']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['BoxScoreV3']>>[0],
  params4: () => Parameters<ReturnType<ReturnType<ReturnType<typeof client>['BoxScoreV3']>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['BoxScoreV3']>>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatBoxScoreV3SeasonWeekHometeamQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['BoxScoreV3']>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatBoxScoreV3SeasonWeekHometeamQueryOptions<TData, TError>(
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

export function getFormatBoxScoresSeasonWeekQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['BoxScores']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['BoxScores']>>[0],
) {
  return ['{format}', '/{format}/BoxScores/{season}/{week}', params, params2, params3] as const
}

export function getFormatBoxScoresSeasonWeekQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['BoxScores']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['BoxScores']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['BoxScores']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['BoxScores']>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client>['BoxScores']>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['BoxScores']>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatBoxScoresSeasonWeekQueryKey>
  >({
    queryKey: getFormatBoxScoresSeasonWeekQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .BoxScores(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatBoxScoresSeasonWeek<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['BoxScores']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['BoxScores']>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['BoxScores']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['BoxScores']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['BoxScores']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatBoxScoresSeasonWeekQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client>['BoxScores']>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatBoxScoresSeasonWeekQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getFormatBoxScoresDeltaSeasonWeekMinutesQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['BoxScoresDelta']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['BoxScoresDelta']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client>['BoxScoresDelta']>>>[0],
) {
  return [
    '{format}',
    '/{format}/BoxScoresDelta/{season}/{week}/{minutes}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getFormatBoxScoresDeltaSeasonWeekMinutesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['BoxScoresDelta']>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['BoxScoresDelta']>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['BoxScoresDelta']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['BoxScoresDelta']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client>['BoxScoresDelta']>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['BoxScoresDelta']>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['BoxScoresDelta']>>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatBoxScoresDeltaSeasonWeekMinutesQueryKey>
  >({
    queryKey: getFormatBoxScoresDeltaSeasonWeekMinutesQueryKey(params, params2, params3, params4),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .BoxScoresDelta(params2)(params3)(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatBoxScoresDeltaSeasonWeekMinutes<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['BoxScoresDelta']>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['BoxScoresDelta']>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['BoxScoresDelta']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['BoxScoresDelta']>>[0],
  params4: () => Parameters<ReturnType<ReturnType<ReturnType<typeof client>['BoxScoresDelta']>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client>['BoxScoresDelta']>>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatBoxScoresDeltaSeasonWeekMinutesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['BoxScoresDelta']>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatBoxScoresDeltaSeasonWeekMinutesQueryOptions<TData, TError>(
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

export function getFormatBoxScoresDeltaV3SeasonWeekPlayerstoincludeMinutesQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['BoxScoresDeltaV3']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['BoxScoresDeltaV3']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client>['BoxScoresDeltaV3']>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['BoxScoresDeltaV3']>>>
  >[0],
) {
  return [
    '{format}',
    '/{format}/BoxScoresDeltaV3/{season}/{week}/{playerstoinclude}/{minutes}',
    params,
    params2,
    params3,
    params4,
    params5,
  ] as const
}

export function getFormatBoxScoresDeltaV3SeasonWeekPlayerstoincludeMinutesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['BoxScoresDeltaV3']>>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['BoxScoresDeltaV3']>>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['BoxScoresDeltaV3']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['BoxScoresDeltaV3']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client>['BoxScoresDeltaV3']>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['BoxScoresDeltaV3']>>>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['BoxScoresDeltaV3']>>>
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['BoxScoresDeltaV3']>>>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatBoxScoresDeltaV3SeasonWeekPlayerstoincludeMinutesQueryKey>
  >({
    queryKey: getFormatBoxScoresDeltaV3SeasonWeekPlayerstoincludeMinutesQueryKey(
      params,
      params2,
      params3,
      params4,
      params5,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .BoxScoresDeltaV3(params2)(params3)(params4)(params5)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatBoxScoresDeltaV3SeasonWeekPlayerstoincludeMinutes<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['BoxScoresDeltaV3']>>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['BoxScoresDeltaV3']>>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['BoxScoresDeltaV3']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['BoxScoresDeltaV3']>>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['BoxScoresDeltaV3']>>
  >[0],
  params5: () => Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['BoxScoresDeltaV3']>>>
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['BoxScoresDeltaV3']>>>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatBoxScoresDeltaV3SeasonWeekPlayerstoincludeMinutesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['BoxScoresDeltaV3']>>>
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatBoxScoresDeltaV3SeasonWeekPlayerstoincludeMinutesQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        params4(),
        params5(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getFormatByesSeasonQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['Byes']>[0],
) {
  return ['{format}', '/{format}/Byes/{season}', params, params2] as const
}

export function getFormatByesSeasonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Byes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Byes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['Byes']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['Byes']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Byes']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatByesSeasonQueryKey>
  >({
    queryKey: getFormatByesSeasonQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .Byes(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatByesSeason<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Byes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Byes']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['Byes']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Byes']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatByesSeasonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['Byes']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatByesSeasonQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFormatCurrentSeasonQueryKey(params: Parameters<typeof client>[0]) {
  return ['{format}', '/{format}/CurrentSeason', params] as const
}

export function getFormatCurrentSeasonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['CurrentSeason']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['CurrentSeason']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['CurrentSeason']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['CurrentSeason']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatCurrentSeasonQueryKey>
  >({
    queryKey: getFormatCurrentSeasonQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).CurrentSeason.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFormatCurrentSeason<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['CurrentSeason']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['CurrentSeason']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['CurrentSeason']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatCurrentSeasonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['CurrentSeason']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatCurrentSeasonQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFormatCurrentWeekQueryKey(params: Parameters<typeof client>[0]) {
  return ['{format}', '/{format}/CurrentWeek', params] as const
}

export function getFormatCurrentWeekQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['CurrentWeek']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['CurrentWeek']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['CurrentWeek']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['CurrentWeek']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatCurrentWeekQueryKey>
  >({
    queryKey: getFormatCurrentWeekQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).CurrentWeek.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFormatCurrentWeek<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['CurrentWeek']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['CurrentWeek']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['CurrentWeek']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatCurrentWeekQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['CurrentWeek']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFormatCurrentWeekQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getFormatDailyFantasyPlayersDateQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['DailyFantasyPlayers']>[0],
) {
  return ['{format}', '/{format}/DailyFantasyPlayers/{date}', params, params2] as const
}

export function getFormatDailyFantasyPlayersDateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['DailyFantasyPlayers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['DailyFantasyPlayers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['DailyFantasyPlayers']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['DailyFantasyPlayers']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['DailyFantasyPlayers']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatDailyFantasyPlayersDateQueryKey>
  >({
    queryKey: getFormatDailyFantasyPlayersDateQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .DailyFantasyPlayers(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatDailyFantasyPlayersDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['DailyFantasyPlayers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['DailyFantasyPlayers']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['DailyFantasyPlayers']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['DailyFantasyPlayers']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatDailyFantasyPlayersDateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['DailyFantasyPlayers']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatDailyFantasyPlayersDateQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getFormatDailyFantasyPointsDateQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['DailyFantasyPoints']>[0],
) {
  return ['{format}', '/{format}/DailyFantasyPoints/{date}', params, params2] as const
}

export function getFormatDailyFantasyPointsDateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['DailyFantasyPoints']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['DailyFantasyPoints']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['DailyFantasyPoints']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['DailyFantasyPoints']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['DailyFantasyPoints']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatDailyFantasyPointsDateQueryKey>
  >({
    queryKey: getFormatDailyFantasyPointsDateQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .DailyFantasyPoints(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatDailyFantasyPointsDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['DailyFantasyPoints']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['DailyFantasyPoints']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['DailyFantasyPoints']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['DailyFantasyPoints']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatDailyFantasyPointsDateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['DailyFantasyPoints']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatDailyFantasyPointsDateQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getFormatDfsSlatesByDateDateQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['DfsSlatesByDate']>[0],
) {
  return ['{format}', '/{format}/DfsSlatesByDate/{date}', params, params2] as const
}

export function getFormatDfsSlatesByDateDateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['DfsSlatesByDate']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['DfsSlatesByDate']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['DfsSlatesByDate']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['DfsSlatesByDate']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['DfsSlatesByDate']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatDfsSlatesByDateDateQueryKey>
  >({
    queryKey: getFormatDfsSlatesByDateDateQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .DfsSlatesByDate(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatDfsSlatesByDateDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['DfsSlatesByDate']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['DfsSlatesByDate']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['DfsSlatesByDate']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['DfsSlatesByDate']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatDfsSlatesByDateDateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['DfsSlatesByDate']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatDfsSlatesByDateDateQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getFormatDfsSlatesByWeekSeasonWeekQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['DfsSlatesByWeek']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['DfsSlatesByWeek']>>[0],
) {
  return [
    '{format}',
    '/{format}/DfsSlatesByWeek/{season}/{week}',
    params,
    params2,
    params3,
  ] as const
}

export function getFormatDfsSlatesByWeekSeasonWeekQueryOptions<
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['DfsSlatesByWeek']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['DfsSlatesByWeek']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['DfsSlatesByWeek']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['DfsSlatesByWeek']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatDfsSlatesByWeekSeasonWeekQueryKey>
  >({
    queryKey: getFormatDfsSlatesByWeekSeasonWeekQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .DfsSlatesByWeek(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatDfsSlatesByWeekSeasonWeek<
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
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['DfsSlatesByWeek']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['DfsSlatesByWeek']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getFormatDfsSlatesByWeekSeasonWeekQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['DfsSlatesByWeek']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatDfsSlatesByWeekSeasonWeekQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getFormatFantasyDefenseByGameSeasonWeekQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['FantasyDefenseByGame']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['FantasyDefenseByGame']>>[0],
) {
  return [
    '{format}',
    '/{format}/FantasyDefenseByGame/{season}/{week}',
    params,
    params2,
    params3,
  ] as const
}

export function getFormatFantasyDefenseByGameSeasonWeekQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['FantasyDefenseByGame']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['FantasyDefenseByGame']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['FantasyDefenseByGame']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['FantasyDefenseByGame']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['FantasyDefenseByGame']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['FantasyDefenseByGame']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatFantasyDefenseByGameSeasonWeekQueryKey>
  >({
    queryKey: getFormatFantasyDefenseByGameSeasonWeekQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .FantasyDefenseByGame(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatFantasyDefenseByGameSeasonWeek<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['FantasyDefenseByGame']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['FantasyDefenseByGame']>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['FantasyDefenseByGame']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['FantasyDefenseByGame']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client>['FantasyDefenseByGame']>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatFantasyDefenseByGameSeasonWeekQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['FantasyDefenseByGame']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatFantasyDefenseByGameSeasonWeekQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getFormatFantasyDefenseByGameByTeamSeasonWeekTeamQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['FantasyDefenseByGameByTeam']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['FantasyDefenseByGameByTeam']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['FantasyDefenseByGameByTeam']>>
  >[0],
) {
  return [
    '{format}',
    '/{format}/FantasyDefenseByGameByTeam/{season}/{week}/{team}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getFormatFantasyDefenseByGameByTeamSeasonWeekTeamQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['FantasyDefenseByGameByTeam']>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['FantasyDefenseByGameByTeam']>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['FantasyDefenseByGameByTeam']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['FantasyDefenseByGameByTeam']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['FantasyDefenseByGameByTeam']>>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client>['FantasyDefenseByGameByTeam']>>
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['FantasyDefenseByGameByTeam']>>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatFantasyDefenseByGameByTeamSeasonWeekTeamQueryKey>
  >({
    queryKey: getFormatFantasyDefenseByGameByTeamSeasonWeekTeamQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .FantasyDefenseByGameByTeam(params2)(params3)(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatFantasyDefenseByGameByTeamSeasonWeekTeam<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['FantasyDefenseByGameByTeam']>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['FantasyDefenseByGameByTeam']>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['FantasyDefenseByGameByTeam']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['FantasyDefenseByGameByTeam']>>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['FantasyDefenseByGameByTeam']>>
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client>['FantasyDefenseByGameByTeam']>>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatFantasyDefenseByGameByTeamSeasonWeekTeamQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['FantasyDefenseByGameByTeam']>>
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatFantasyDefenseByGameByTeamSeasonWeekTeamQueryOptions<TData, TError>(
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

export function getFormatFantasyDefenseBySeasonSeasonQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['FantasyDefenseBySeason']>[0],
) {
  return ['{format}', '/{format}/FantasyDefenseBySeason/{season}', params, params2] as const
}

export function getFormatFantasyDefenseBySeasonSeasonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['FantasyDefenseBySeason']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['FantasyDefenseBySeason']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['FantasyDefenseBySeason']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['FantasyDefenseBySeason']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['FantasyDefenseBySeason']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatFantasyDefenseBySeasonSeasonQueryKey>
  >({
    queryKey: getFormatFantasyDefenseBySeasonSeasonQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .FantasyDefenseBySeason(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatFantasyDefenseBySeasonSeason<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['FantasyDefenseBySeason']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['FantasyDefenseBySeason']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['FantasyDefenseBySeason']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['FantasyDefenseBySeason']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatFantasyDefenseBySeasonSeasonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['FantasyDefenseBySeason']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatFantasyDefenseBySeasonSeasonQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getFormatFantasyDefenseBySeasonByTeamSeasonTeamQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['FantasyDefenseBySeasonByTeam']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['FantasyDefenseBySeasonByTeam']>>[0],
) {
  return [
    '{format}',
    '/{format}/FantasyDefenseBySeasonByTeam/{season}/{team}',
    params,
    params2,
    params3,
  ] as const
}

export function getFormatFantasyDefenseBySeasonByTeamSeasonTeamQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['FantasyDefenseBySeasonByTeam']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['FantasyDefenseBySeasonByTeam']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['FantasyDefenseBySeasonByTeam']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['FantasyDefenseBySeasonByTeam']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['FantasyDefenseBySeasonByTeam']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['FantasyDefenseBySeasonByTeam']>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatFantasyDefenseBySeasonByTeamSeasonTeamQueryKey>
  >({
    queryKey: getFormatFantasyDefenseBySeasonByTeamSeasonTeamQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .FantasyDefenseBySeasonByTeam(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatFantasyDefenseBySeasonByTeamSeasonTeam<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['FantasyDefenseBySeasonByTeam']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['FantasyDefenseBySeasonByTeam']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['FantasyDefenseBySeasonByTeam']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['FantasyDefenseBySeasonByTeam']>
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['FantasyDefenseBySeasonByTeam']>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatFantasyDefenseBySeasonByTeamSeasonTeamQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['FantasyDefenseBySeasonByTeam']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatFantasyDefenseBySeasonByTeamSeasonTeamQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getFormatFantasyPlayersQueryKey(params: Parameters<typeof client>[0]) {
  return ['{format}', '/{format}/FantasyPlayers', params] as const
}

export function getFormatFantasyPlayersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['FantasyPlayers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['FantasyPlayers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['FantasyPlayers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['FantasyPlayers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatFantasyPlayersQueryKey>
  >({
    queryKey: getFormatFantasyPlayersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).FantasyPlayers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFormatFantasyPlayers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['FantasyPlayers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['FantasyPlayers']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['FantasyPlayers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatFantasyPlayersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['FantasyPlayers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatFantasyPlayersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFormatFantasyPlayersIDPQueryKey(params: Parameters<typeof client>[0]) {
  return ['{format}', '/{format}/FantasyPlayersIDP', params] as const
}

export function getFormatFantasyPlayersIDPQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['FantasyPlayersIDP']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['FantasyPlayersIDP']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['FantasyPlayersIDP']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['FantasyPlayersIDP']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatFantasyPlayersIDPQueryKey>
  >({
    queryKey: getFormatFantasyPlayersIDPQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).FantasyPlayersIDP.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFormatFantasyPlayersIDP<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['FantasyPlayersIDP']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['FantasyPlayersIDP']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['FantasyPlayersIDP']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatFantasyPlayersIDPQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['FantasyPlayersIDP']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatFantasyPlayersIDPQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFormatFinalBoxScoresQueryKey(params: Parameters<typeof client>[0]) {
  return ['{format}', '/{format}/FinalBoxScores', params] as const
}

export function getFormatFinalBoxScoresQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['FinalBoxScores']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['FinalBoxScores']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['FinalBoxScores']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['FinalBoxScores']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatFinalBoxScoresQueryKey>
  >({
    queryKey: getFormatFinalBoxScoresQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).FinalBoxScores.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFormatFinalBoxScores<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['FinalBoxScores']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['FinalBoxScores']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['FinalBoxScores']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatFinalBoxScoresQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['FinalBoxScores']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatFinalBoxScoresQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFormatFreeAgentsQueryKey(params: Parameters<typeof client>[0]) {
  return ['{format}', '/{format}/FreeAgents', params] as const
}

export function getFormatFreeAgentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['FreeAgents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['FreeAgents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['FreeAgents']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['FreeAgents']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatFreeAgentsQueryKey>
  >({
    queryKey: getFormatFreeAgentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).FreeAgents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFormatFreeAgents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['FreeAgents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['FreeAgents']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['FreeAgents']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatFreeAgentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['FreeAgents']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFormatFreeAgentsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getFormatGameLeagueLeadersSeasonWeekPositionColumnQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['GameLeagueLeaders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['GameLeagueLeaders']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client>['GameLeagueLeaders']>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['GameLeagueLeaders']>>>
  >[0],
) {
  return [
    '{format}',
    '/{format}/GameLeagueLeaders/{season}/{week}/{position}/{column}',
    params,
    params2,
    params3,
    params4,
    params5,
  ] as const
}

export function getFormatGameLeagueLeadersSeasonWeekPositionColumnQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['GameLeagueLeaders']>>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['GameLeagueLeaders']>>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['GameLeagueLeaders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['GameLeagueLeaders']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client>['GameLeagueLeaders']>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['GameLeagueLeaders']>>>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['GameLeagueLeaders']>>>
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['GameLeagueLeaders']>>>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatGameLeagueLeadersSeasonWeekPositionColumnQueryKey>
  >({
    queryKey: getFormatGameLeagueLeadersSeasonWeekPositionColumnQueryKey(
      params,
      params2,
      params3,
      params4,
      params5,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .GameLeagueLeaders(params2)(params3)(params4)(params5)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatGameLeagueLeadersSeasonWeekPositionColumn<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['GameLeagueLeaders']>>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['GameLeagueLeaders']>>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['GameLeagueLeaders']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['GameLeagueLeaders']>>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['GameLeagueLeaders']>>
  >[0],
  params5: () => Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['GameLeagueLeaders']>>>
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['GameLeagueLeaders']>>>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatGameLeagueLeadersSeasonWeekPositionColumnQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['GameLeagueLeaders']>>>
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatGameLeagueLeadersSeasonWeekPositionColumnQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        params4(),
        params5(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getFormatGameStatsSeasonQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['GameStats']>[0],
) {
  return ['{format}', '/{format}/GameStats/{season}', params, params2] as const
}

export function getFormatGameStatsSeasonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['GameStats']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['GameStats']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['GameStats']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['GameStats']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['GameStats']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatGameStatsSeasonQueryKey>
  >({
    queryKey: getFormatGameStatsSeasonQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .GameStats(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatGameStatsSeason<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['GameStats']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['GameStats']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['GameStats']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['GameStats']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatGameStatsSeasonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['GameStats']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatGameStatsSeasonQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFormatGameStatsByWeekSeasonWeekQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['GameStatsByWeek']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['GameStatsByWeek']>>[0],
) {
  return [
    '{format}',
    '/{format}/GameStatsByWeek/{season}/{week}',
    params,
    params2,
    params3,
  ] as const
}

export function getFormatGameStatsByWeekSeasonWeekQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['GameStatsByWeek']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['GameStatsByWeek']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['GameStatsByWeek']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['GameStatsByWeek']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['GameStatsByWeek']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['GameStatsByWeek']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatGameStatsByWeekSeasonWeekQueryKey>
  >({
    queryKey: getFormatGameStatsByWeekSeasonWeekQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .GameStatsByWeek(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatGameStatsByWeekSeasonWeek<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['GameStatsByWeek']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['GameStatsByWeek']>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['GameStatsByWeek']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['GameStatsByWeek']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client>['GameStatsByWeek']>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatGameStatsByWeekSeasonWeekQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['GameStatsByWeek']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatGameStatsByWeekSeasonWeekQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getFormatInjuriesSeasonWeekQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['Injuries']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['Injuries']>>[0],
) {
  return ['{format}', '/{format}/Injuries/{season}/{week}', params, params2, params3] as const
}

export function getFormatInjuriesSeasonWeekQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['Injuries']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['Injuries']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['Injuries']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['Injuries']>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client>['Injuries']>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['Injuries']>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatInjuriesSeasonWeekQueryKey>
  >({
    queryKey: getFormatInjuriesSeasonWeekQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .Injuries(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatInjuriesSeasonWeek<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['Injuries']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['Injuries']>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['Injuries']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['Injuries']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['Injuries']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatInjuriesSeasonWeekQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client>['Injuries']>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatInjuriesSeasonWeekQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getFormatInjuriesSeasonWeekTeamQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['Injuries']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['Injuries']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client>['Injuries']>>>[0],
) {
  return [
    '{format}',
    '/{format}/Injuries/{season}/{week}/{team}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getFormatInjuriesSeasonWeekTeamQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['Injuries']>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['Injuries']>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['Injuries']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['Injuries']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client>['Injuries']>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['Injuries']>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['Injuries']>>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatInjuriesSeasonWeekTeamQueryKey>
  >({
    queryKey: getFormatInjuriesSeasonWeekTeamQueryKey(params, params2, params3, params4),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .Injuries(params2)(params3)(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatInjuriesSeasonWeekTeam<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['Injuries']>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['Injuries']>>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['Injuries']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['Injuries']>>[0],
  params4: () => Parameters<ReturnType<ReturnType<ReturnType<typeof client>['Injuries']>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['Injuries']>>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatInjuriesSeasonWeekTeamQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['Injuries']>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatInjuriesSeasonWeekTeamQueryOptions<TData, TError>(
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

export function getFormatLastCompletedSeasonQueryKey(params: Parameters<typeof client>[0]) {
  return ['{format}', '/{format}/LastCompletedSeason', params] as const
}

export function getFormatLastCompletedSeasonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['LastCompletedSeason']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['LastCompletedSeason']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['LastCompletedSeason']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['LastCompletedSeason']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatLastCompletedSeasonQueryKey>
  >({
    queryKey: getFormatLastCompletedSeasonQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).LastCompletedSeason.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFormatLastCompletedSeason<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['LastCompletedSeason']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['LastCompletedSeason']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['LastCompletedSeason']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatLastCompletedSeasonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['LastCompletedSeason']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatLastCompletedSeasonQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFormatLastCompletedWeekQueryKey(params: Parameters<typeof client>[0]) {
  return ['{format}', '/{format}/LastCompletedWeek', params] as const
}

export function getFormatLastCompletedWeekQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['LastCompletedWeek']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['LastCompletedWeek']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['LastCompletedWeek']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['LastCompletedWeek']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatLastCompletedWeekQueryKey>
  >({
    queryKey: getFormatLastCompletedWeekQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).LastCompletedWeek.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFormatLastCompletedWeek<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['LastCompletedWeek']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['LastCompletedWeek']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['LastCompletedWeek']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatLastCompletedWeekQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['LastCompletedWeek']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatLastCompletedWeekQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFormatLiveBoxScoresQueryKey(params: Parameters<typeof client>[0]) {
  return ['{format}', '/{format}/LiveBoxScores', params] as const
}

export function getFormatLiveBoxScoresQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['LiveBoxScores']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['LiveBoxScores']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['LiveBoxScores']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['LiveBoxScores']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatLiveBoxScoresQueryKey>
  >({
    queryKey: getFormatLiveBoxScoresQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).LiveBoxScores.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFormatLiveBoxScores<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['LiveBoxScores']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['LiveBoxScores']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['LiveBoxScores']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatLiveBoxScoresQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['LiveBoxScores']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatLiveBoxScoresQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFormatNewsQueryKey(params: Parameters<typeof client>[0]) {
  return ['{format}', '/{format}/News', params] as const
}

export function getFormatNewsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['News']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['News']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['News']['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client>['News']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFormatNewsQueryKey>
  >({
    queryKey: getFormatNewsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).News.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFormatNews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['News']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['News']['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['News']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatNewsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['News']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFormatNewsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getFormatNewsByDateDateQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['NewsByDate']>[0],
) {
  return ['{format}', '/{format}/NewsByDate/{date}', params, params2] as const
}

export function getFormatNewsByDateDateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['NewsByDate']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['NewsByDate']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['NewsByDate']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['NewsByDate']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['NewsByDate']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatNewsByDateDateQueryKey>
  >({
    queryKey: getFormatNewsByDateDateQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .NewsByDate(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatNewsByDateDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['NewsByDate']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['NewsByDate']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['NewsByDate']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['NewsByDate']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatNewsByDateDateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['NewsByDate']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatNewsByDateDateQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFormatNewsByPlayerIDPlayeridQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['NewsByPlayerID']>[0],
) {
  return ['{format}', '/{format}/NewsByPlayerID/{playerid}', params, params2] as const
}

export function getFormatNewsByPlayerIDPlayeridQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['NewsByPlayerID']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['NewsByPlayerID']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['NewsByPlayerID']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['NewsByPlayerID']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['NewsByPlayerID']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatNewsByPlayerIDPlayeridQueryKey>
  >({
    queryKey: getFormatNewsByPlayerIDPlayeridQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .NewsByPlayerID(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatNewsByPlayerIDPlayerid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['NewsByPlayerID']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['NewsByPlayerID']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['NewsByPlayerID']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['NewsByPlayerID']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatNewsByPlayerIDPlayeridQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['NewsByPlayerID']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatNewsByPlayerIDPlayeridQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getFormatNewsByTeamTeamQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['NewsByTeam']>[0],
) {
  return ['{format}', '/{format}/NewsByTeam/{team}', params, params2] as const
}

export function getFormatNewsByTeamTeamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['NewsByTeam']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['NewsByTeam']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['NewsByTeam']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['NewsByTeam']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['NewsByTeam']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatNewsByTeamTeamQueryKey>
  >({
    queryKey: getFormatNewsByTeamTeamQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .NewsByTeam(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatNewsByTeamTeam<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['NewsByTeam']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['NewsByTeam']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['NewsByTeam']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['NewsByTeam']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatNewsByTeamTeamQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['NewsByTeam']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatNewsByTeamTeamQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFormatPlayerPlayeridQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['Player']>[0],
) {
  return ['{format}', '/{format}/Player/{playerid}', params, params2] as const
}

export function getFormatPlayerPlayeridQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Player']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Player']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['Player']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['Player']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Player']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatPlayerPlayeridQueryKey>
  >({
    queryKey: getFormatPlayerPlayeridQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .Player(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatPlayerPlayerid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Player']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Player']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['Player']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Player']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatPlayerPlayeridQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['Player']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatPlayerPlayeridQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFormatPlayerGameRedZoneInsideFiveStatsSeasonWeekQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerGameRedZoneInsideFiveStats']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['PlayerGameRedZoneInsideFiveStats']>>[0],
) {
  return [
    '{format}',
    '/{format}/PlayerGameRedZoneInsideFiveStats/{season}/{week}',
    params,
    params2,
    params3,
  ] as const
}

export function getFormatPlayerGameRedZoneInsideFiveStatsSeasonWeekQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameRedZoneInsideFiveStats']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameRedZoneInsideFiveStats']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerGameRedZoneInsideFiveStats']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['PlayerGameRedZoneInsideFiveStats']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameRedZoneInsideFiveStats']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['PlayerGameRedZoneInsideFiveStats']>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatPlayerGameRedZoneInsideFiveStatsSeasonWeekQueryKey>
  >({
    queryKey: getFormatPlayerGameRedZoneInsideFiveStatsSeasonWeekQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .PlayerGameRedZoneInsideFiveStats(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatPlayerGameRedZoneInsideFiveStatsSeasonWeek<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameRedZoneInsideFiveStats']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameRedZoneInsideFiveStats']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['PlayerGameRedZoneInsideFiveStats']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['PlayerGameRedZoneInsideFiveStats']>
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['PlayerGameRedZoneInsideFiveStats']>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatPlayerGameRedZoneInsideFiveStatsSeasonWeekQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameRedZoneInsideFiveStats']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatPlayerGameRedZoneInsideFiveStatsSeasonWeekQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getFormatPlayerGameRedZoneInsideTenStatsSeasonWeekQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerGameRedZoneInsideTenStats']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['PlayerGameRedZoneInsideTenStats']>>[0],
) {
  return [
    '{format}',
    '/{format}/PlayerGameRedZoneInsideTenStats/{season}/{week}',
    params,
    params2,
    params3,
  ] as const
}

export function getFormatPlayerGameRedZoneInsideTenStatsSeasonWeekQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameRedZoneInsideTenStats']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameRedZoneInsideTenStats']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerGameRedZoneInsideTenStats']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['PlayerGameRedZoneInsideTenStats']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameRedZoneInsideTenStats']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['PlayerGameRedZoneInsideTenStats']>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatPlayerGameRedZoneInsideTenStatsSeasonWeekQueryKey>
  >({
    queryKey: getFormatPlayerGameRedZoneInsideTenStatsSeasonWeekQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .PlayerGameRedZoneInsideTenStats(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatPlayerGameRedZoneInsideTenStatsSeasonWeek<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameRedZoneInsideTenStats']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameRedZoneInsideTenStats']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['PlayerGameRedZoneInsideTenStats']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['PlayerGameRedZoneInsideTenStats']>
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['PlayerGameRedZoneInsideTenStats']>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatPlayerGameRedZoneInsideTenStatsSeasonWeekQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameRedZoneInsideTenStats']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatPlayerGameRedZoneInsideTenStatsSeasonWeekQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getFormatPlayerGameRedZoneStatsSeasonWeekQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerGameRedZoneStats']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['PlayerGameRedZoneStats']>>[0],
) {
  return [
    '{format}',
    '/{format}/PlayerGameRedZoneStats/{season}/{week}',
    params,
    params2,
    params3,
  ] as const
}

export function getFormatPlayerGameRedZoneStatsSeasonWeekQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameRedZoneStats']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameRedZoneStats']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerGameRedZoneStats']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['PlayerGameRedZoneStats']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameRedZoneStats']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameRedZoneStats']>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatPlayerGameRedZoneStatsSeasonWeekQueryKey>
  >({
    queryKey: getFormatPlayerGameRedZoneStatsSeasonWeekQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .PlayerGameRedZoneStats(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatPlayerGameRedZoneStatsSeasonWeek<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameRedZoneStats']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameRedZoneStats']>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['PlayerGameRedZoneStats']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['PlayerGameRedZoneStats']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameRedZoneStats']>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatPlayerGameRedZoneStatsSeasonWeekQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameRedZoneStats']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatPlayerGameRedZoneStatsSeasonWeekQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getFormatPlayerGameStatsByPlayerIDSeasonWeekPlayeridQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerGameStatsByPlayerID']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['PlayerGameStatsByPlayerID']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByPlayerID']>>
  >[0],
) {
  return [
    '{format}',
    '/{format}/PlayerGameStatsByPlayerID/{season}/{week}/{playerid}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getFormatPlayerGameStatsByPlayerIDSeasonWeekPlayeridQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByPlayerID']>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByPlayerID']>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerGameStatsByPlayerID']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['PlayerGameStatsByPlayerID']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByPlayerID']>>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByPlayerID']>>
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByPlayerID']>>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatPlayerGameStatsByPlayerIDSeasonWeekPlayeridQueryKey>
  >({
    queryKey: getFormatPlayerGameStatsByPlayerIDSeasonWeekPlayeridQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .PlayerGameStatsByPlayerID(params2)(params3)(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatPlayerGameStatsByPlayerIDSeasonWeekPlayerid<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByPlayerID']>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByPlayerID']>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['PlayerGameStatsByPlayerID']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['PlayerGameStatsByPlayerID']>>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByPlayerID']>>
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByPlayerID']>>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatPlayerGameStatsByPlayerIDSeasonWeekPlayeridQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByPlayerID']>>
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatPlayerGameStatsByPlayerIDSeasonWeekPlayeridQueryOptions<TData, TError>(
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

export function getFormatPlayerGameStatsBySeasonSeasonPlayeridNumberofgamesQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerGameStatsBySeason']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['PlayerGameStatsBySeason']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsBySeason']>>
  >[0],
) {
  return [
    '{format}',
    '/{format}/PlayerGameStatsBySeason/{season}/{playerid}/{numberofgames}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getFormatPlayerGameStatsBySeasonSeasonPlayeridNumberofgamesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsBySeason']>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsBySeason']>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerGameStatsBySeason']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['PlayerGameStatsBySeason']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsBySeason']>>
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsBySeason']>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsBySeason']>>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatPlayerGameStatsBySeasonSeasonPlayeridNumberofgamesQueryKey>
  >({
    queryKey: getFormatPlayerGameStatsBySeasonSeasonPlayeridNumberofgamesQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .PlayerGameStatsBySeason(params2)(params3)(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatPlayerGameStatsBySeasonSeasonPlayeridNumberofgames<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsBySeason']>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsBySeason']>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['PlayerGameStatsBySeason']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['PlayerGameStatsBySeason']>>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsBySeason']>>
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsBySeason']>>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatPlayerGameStatsBySeasonSeasonPlayeridNumberofgamesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsBySeason']>>
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatPlayerGameStatsBySeasonSeasonPlayeridNumberofgamesQueryOptions<TData, TError>(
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

export function getFormatPlayerGameStatsByTeamSeasonWeekTeamQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerGameStatsByTeam']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['PlayerGameStatsByTeam']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByTeam']>>
  >[0],
) {
  return [
    '{format}',
    '/{format}/PlayerGameStatsByTeam/{season}/{week}/{team}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getFormatPlayerGameStatsByTeamSeasonWeekTeamQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByTeam']>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByTeam']>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerGameStatsByTeam']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['PlayerGameStatsByTeam']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByTeam']>>
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByTeam']>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByTeam']>>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatPlayerGameStatsByTeamSeasonWeekTeamQueryKey>
  >({
    queryKey: getFormatPlayerGameStatsByTeamSeasonWeekTeamQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .PlayerGameStatsByTeam(params2)(params3)(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatPlayerGameStatsByTeamSeasonWeekTeam<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByTeam']>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByTeam']>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['PlayerGameStatsByTeam']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['PlayerGameStatsByTeam']>>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByTeam']>>
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByTeam']>>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatPlayerGameStatsByTeamSeasonWeekTeamQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByTeam']>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatPlayerGameStatsByTeamSeasonWeekTeamQueryOptions<TData, TError>(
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

export function getFormatPlayerGameStatsByWeekSeasonWeekQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerGameStatsByWeek']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['PlayerGameStatsByWeek']>>[0],
) {
  return [
    '{format}',
    '/{format}/PlayerGameStatsByWeek/{season}/{week}',
    params,
    params2,
    params3,
  ] as const
}

export function getFormatPlayerGameStatsByWeekSeasonWeekQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByWeek']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByWeek']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerGameStatsByWeek']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['PlayerGameStatsByWeek']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByWeek']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByWeek']>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatPlayerGameStatsByWeekSeasonWeekQueryKey>
  >({
    queryKey: getFormatPlayerGameStatsByWeekSeasonWeekQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .PlayerGameStatsByWeek(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatPlayerGameStatsByWeekSeasonWeek<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByWeek']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByWeek']>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['PlayerGameStatsByWeek']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['PlayerGameStatsByWeek']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByWeek']>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatPlayerGameStatsByWeekSeasonWeekQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByWeek']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatPlayerGameStatsByWeekSeasonWeekQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getFormatPlayerGameStatsByWeekDeltaSeasonWeekMinutesQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerGameStatsByWeekDelta']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['PlayerGameStatsByWeekDelta']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByWeekDelta']>>
  >[0],
) {
  return [
    '{format}',
    '/{format}/PlayerGameStatsByWeekDelta/{season}/{week}/{minutes}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getFormatPlayerGameStatsByWeekDeltaSeasonWeekMinutesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByWeekDelta']>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByWeekDelta']>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerGameStatsByWeekDelta']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['PlayerGameStatsByWeekDelta']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByWeekDelta']>>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByWeekDelta']>>
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByWeekDelta']>>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatPlayerGameStatsByWeekDeltaSeasonWeekMinutesQueryKey>
  >({
    queryKey: getFormatPlayerGameStatsByWeekDeltaSeasonWeekMinutesQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .PlayerGameStatsByWeekDelta(params2)(params3)(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatPlayerGameStatsByWeekDeltaSeasonWeekMinutes<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByWeekDelta']>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByWeekDelta']>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['PlayerGameStatsByWeekDelta']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['PlayerGameStatsByWeekDelta']>>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByWeekDelta']>>
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByWeekDelta']>>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatPlayerGameStatsByWeekDeltaSeasonWeekMinutesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByWeekDelta']>>
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatPlayerGameStatsByWeekDeltaSeasonWeekMinutesQueryOptions<TData, TError>(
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

export function getFormatPlayerGameStatsDeltaMinutesQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerGameStatsDelta']>[0],
) {
  return ['{format}', '/{format}/PlayerGameStatsDelta/{minutes}', params, params2] as const
}

export function getFormatPlayerGameStatsDeltaMinutesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsDelta']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsDelta']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerGameStatsDelta']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['PlayerGameStatsDelta']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsDelta']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatPlayerGameStatsDeltaMinutesQueryKey>
  >({
    queryKey: getFormatPlayerGameStatsDeltaMinutesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .PlayerGameStatsDelta(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatPlayerGameStatsDeltaMinutes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsDelta']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsDelta']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['PlayerGameStatsDelta']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsDelta']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatPlayerGameStatsDeltaMinutesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['PlayerGameStatsDelta']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatPlayerGameStatsDeltaMinutesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getFormatPlayerOwnershipSeasonWeekQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerOwnership']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['PlayerOwnership']>>[0],
) {
  return [
    '{format}',
    '/{format}/PlayerOwnership/{season}/{week}',
    params,
    params2,
    params3,
  ] as const
}

export function getFormatPlayerOwnershipSeasonWeekQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayerOwnership']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayerOwnership']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerOwnership']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['PlayerOwnership']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['PlayerOwnership']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayerOwnership']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatPlayerOwnershipSeasonWeekQueryKey>
  >({
    queryKey: getFormatPlayerOwnershipSeasonWeekQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .PlayerOwnership(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatPlayerOwnershipSeasonWeek<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayerOwnership']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayerOwnership']>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['PlayerOwnership']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['PlayerOwnership']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client>['PlayerOwnership']>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatPlayerOwnershipSeasonWeekQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerOwnership']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatPlayerOwnershipSeasonWeekQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getFormatPlayerSeasonRedZoneInsideFiveStatsSeasonQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerSeasonRedZoneInsideFiveStats']>[0],
) {
  return [
    '{format}',
    '/{format}/PlayerSeasonRedZoneInsideFiveStats/{season}',
    params,
    params2,
  ] as const
}

export function getFormatPlayerSeasonRedZoneInsideFiveStatsSeasonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonRedZoneInsideFiveStats']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonRedZoneInsideFiveStats']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerSeasonRedZoneInsideFiveStats']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['PlayerSeasonRedZoneInsideFiveStats']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['PlayerSeasonRedZoneInsideFiveStats']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatPlayerSeasonRedZoneInsideFiveStatsSeasonQueryKey>
  >({
    queryKey: getFormatPlayerSeasonRedZoneInsideFiveStatsSeasonQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .PlayerSeasonRedZoneInsideFiveStats(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatPlayerSeasonRedZoneInsideFiveStatsSeason<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonRedZoneInsideFiveStats']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonRedZoneInsideFiveStats']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['PlayerSeasonRedZoneInsideFiveStats']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['PlayerSeasonRedZoneInsideFiveStats']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatPlayerSeasonRedZoneInsideFiveStatsSeasonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['PlayerSeasonRedZoneInsideFiveStats']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatPlayerSeasonRedZoneInsideFiveStatsSeasonQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getFormatPlayerSeasonRedZoneInsideTenStatsSeasonQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerSeasonRedZoneInsideTenStats']>[0],
) {
  return [
    '{format}',
    '/{format}/PlayerSeasonRedZoneInsideTenStats/{season}',
    params,
    params2,
  ] as const
}

export function getFormatPlayerSeasonRedZoneInsideTenStatsSeasonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonRedZoneInsideTenStats']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonRedZoneInsideTenStats']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerSeasonRedZoneInsideTenStats']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['PlayerSeasonRedZoneInsideTenStats']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['PlayerSeasonRedZoneInsideTenStats']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatPlayerSeasonRedZoneInsideTenStatsSeasonQueryKey>
  >({
    queryKey: getFormatPlayerSeasonRedZoneInsideTenStatsSeasonQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .PlayerSeasonRedZoneInsideTenStats(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatPlayerSeasonRedZoneInsideTenStatsSeason<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonRedZoneInsideTenStats']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonRedZoneInsideTenStats']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['PlayerSeasonRedZoneInsideTenStats']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['PlayerSeasonRedZoneInsideTenStats']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatPlayerSeasonRedZoneInsideTenStatsSeasonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['PlayerSeasonRedZoneInsideTenStats']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatPlayerSeasonRedZoneInsideTenStatsSeasonQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getFormatPlayerSeasonRedZoneStatsSeasonQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerSeasonRedZoneStats']>[0],
) {
  return ['{format}', '/{format}/PlayerSeasonRedZoneStats/{season}', params, params2] as const
}

export function getFormatPlayerSeasonRedZoneStatsSeasonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonRedZoneStats']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonRedZoneStats']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerSeasonRedZoneStats']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['PlayerSeasonRedZoneStats']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonRedZoneStats']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatPlayerSeasonRedZoneStatsSeasonQueryKey>
  >({
    queryKey: getFormatPlayerSeasonRedZoneStatsSeasonQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .PlayerSeasonRedZoneStats(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatPlayerSeasonRedZoneStatsSeason<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonRedZoneStats']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonRedZoneStats']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['PlayerSeasonRedZoneStats']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonRedZoneStats']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatPlayerSeasonRedZoneStatsSeasonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['PlayerSeasonRedZoneStats']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatPlayerSeasonRedZoneStatsSeasonQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getFormatPlayerSeasonStatsSeasonQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerSeasonStats']>[0],
) {
  return ['{format}', '/{format}/PlayerSeasonStats/{season}', params, params2] as const
}

export function getFormatPlayerSeasonStatsSeasonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonStats']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonStats']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerSeasonStats']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['PlayerSeasonStats']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonStats']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatPlayerSeasonStatsSeasonQueryKey>
  >({
    queryKey: getFormatPlayerSeasonStatsSeasonQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .PlayerSeasonStats(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatPlayerSeasonStatsSeason<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonStats']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonStats']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['PlayerSeasonStats']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonStats']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatPlayerSeasonStatsSeasonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['PlayerSeasonStats']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatPlayerSeasonStatsSeasonQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getFormatPlayerSeasonStatsByPlayerIDSeasonPlayeridQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerSeasonStatsByPlayerID']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['PlayerSeasonStatsByPlayerID']>>[0],
) {
  return [
    '{format}',
    '/{format}/PlayerSeasonStatsByPlayerID/{season}/{playerid}',
    params,
    params2,
    params3,
  ] as const
}

export function getFormatPlayerSeasonStatsByPlayerIDSeasonPlayeridQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonStatsByPlayerID']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonStatsByPlayerID']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerSeasonStatsByPlayerID']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['PlayerSeasonStatsByPlayerID']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonStatsByPlayerID']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonStatsByPlayerID']>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatPlayerSeasonStatsByPlayerIDSeasonPlayeridQueryKey>
  >({
    queryKey: getFormatPlayerSeasonStatsByPlayerIDSeasonPlayeridQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .PlayerSeasonStatsByPlayerID(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatPlayerSeasonStatsByPlayerIDSeasonPlayerid<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonStatsByPlayerID']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonStatsByPlayerID']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['PlayerSeasonStatsByPlayerID']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['PlayerSeasonStatsByPlayerID']>
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['PlayerSeasonStatsByPlayerID']>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatPlayerSeasonStatsByPlayerIDSeasonPlayeridQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonStatsByPlayerID']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatPlayerSeasonStatsByPlayerIDSeasonPlayeridQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getFormatPlayerSeasonStatsByTeamSeasonTeamQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerSeasonStatsByTeam']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['PlayerSeasonStatsByTeam']>>[0],
) {
  return [
    '{format}',
    '/{format}/PlayerSeasonStatsByTeam/{season}/{team}',
    params,
    params2,
    params3,
  ] as const
}

export function getFormatPlayerSeasonStatsByTeamSeasonTeamQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonStatsByTeam']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonStatsByTeam']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerSeasonStatsByTeam']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['PlayerSeasonStatsByTeam']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonStatsByTeam']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonStatsByTeam']>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatPlayerSeasonStatsByTeamSeasonTeamQueryKey>
  >({
    queryKey: getFormatPlayerSeasonStatsByTeamSeasonTeamQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .PlayerSeasonStatsByTeam(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatPlayerSeasonStatsByTeamSeasonTeam<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonStatsByTeam']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonStatsByTeam']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['PlayerSeasonStatsByTeam']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['PlayerSeasonStatsByTeam']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonStatsByTeam']>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatPlayerSeasonStatsByTeamSeasonTeamQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonStatsByTeam']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatPlayerSeasonStatsByTeamSeasonTeamQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getFormatPlayerSeasonThirdDownStatsSeasonQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerSeasonThirdDownStats']>[0],
) {
  return ['{format}', '/{format}/PlayerSeasonThirdDownStats/{season}', params, params2] as const
}

export function getFormatPlayerSeasonThirdDownStatsSeasonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonThirdDownStats']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonThirdDownStats']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerSeasonThirdDownStats']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['PlayerSeasonThirdDownStats']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonThirdDownStats']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatPlayerSeasonThirdDownStatsSeasonQueryKey>
  >({
    queryKey: getFormatPlayerSeasonThirdDownStatsSeasonQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .PlayerSeasonThirdDownStats(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatPlayerSeasonThirdDownStatsSeason<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonThirdDownStats']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonThirdDownStats']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['PlayerSeasonThirdDownStats']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonThirdDownStats']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatPlayerSeasonThirdDownStatsSeasonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['PlayerSeasonThirdDownStats']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatPlayerSeasonThirdDownStatsSeasonQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getFormatPlayersQueryKey(params: Parameters<typeof client>[0]) {
  return ['{format}', '/{format}/Players', params] as const
}

export function getFormatPlayersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['Players']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['Players']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['Players']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['Players']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatPlayersQueryKey>
  >({
    queryKey: getFormatPlayersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).Players.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFormatPlayers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['Players']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['Players']['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['Players']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatPlayersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['Players']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFormatPlayersQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getFormatPlayersTeamQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['Players']>[0],
) {
  return ['{format}', '/{format}/Players/{team}', params, params2] as const
}

export function getFormatPlayersTeamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Players']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Players']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['Players']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['Players']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Players']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatPlayersTeamQueryKey>
  >({
    queryKey: getFormatPlayersTeamQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .Players(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatPlayersTeam<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Players']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Players']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['Players']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Players']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatPlayersTeamQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['Players']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatPlayersTeamQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFormatProBowlersSeasonQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['ProBowlers']>[0],
) {
  return ['{format}', '/{format}/ProBowlers/{season}', params, params2] as const
}

export function getFormatProBowlersSeasonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['ProBowlers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['ProBowlers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['ProBowlers']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['ProBowlers']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['ProBowlers']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatProBowlersSeasonQueryKey>
  >({
    queryKey: getFormatProBowlersSeasonQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .ProBowlers(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatProBowlersSeason<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['ProBowlers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['ProBowlers']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['ProBowlers']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['ProBowlers']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatProBowlersSeasonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['ProBowlers']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatProBowlersSeasonQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFormatRecentlyUpdatedBoxScoresMinutesQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['RecentlyUpdatedBoxScores']>[0],
) {
  return ['{format}', '/{format}/RecentlyUpdatedBoxScores/{minutes}', params, params2] as const
}

export function getFormatRecentlyUpdatedBoxScoresMinutesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['RecentlyUpdatedBoxScores']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['RecentlyUpdatedBoxScores']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['RecentlyUpdatedBoxScores']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['RecentlyUpdatedBoxScores']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['RecentlyUpdatedBoxScores']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatRecentlyUpdatedBoxScoresMinutesQueryKey>
  >({
    queryKey: getFormatRecentlyUpdatedBoxScoresMinutesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .RecentlyUpdatedBoxScores(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatRecentlyUpdatedBoxScoresMinutes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['RecentlyUpdatedBoxScores']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['RecentlyUpdatedBoxScores']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['RecentlyUpdatedBoxScores']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['RecentlyUpdatedBoxScores']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatRecentlyUpdatedBoxScoresMinutesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['RecentlyUpdatedBoxScores']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatRecentlyUpdatedBoxScoresMinutesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getFormatRookiesSeasonQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['Rookies']>[0],
) {
  return ['{format}', '/{format}/Rookies/{season}', params, params2] as const
}

export function getFormatRookiesSeasonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Rookies']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Rookies']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['Rookies']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['Rookies']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Rookies']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatRookiesSeasonQueryKey>
  >({
    queryKey: getFormatRookiesSeasonQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .Rookies(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatRookiesSeason<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Rookies']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Rookies']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['Rookies']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Rookies']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatRookiesSeasonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['Rookies']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatRookiesSeasonQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFormatSchedulesSeasonQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['Schedules']>[0],
) {
  return ['{format}', '/{format}/Schedules/{season}', params, params2] as const
}

export function getFormatSchedulesSeasonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Schedules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Schedules']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['Schedules']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['Schedules']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Schedules']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatSchedulesSeasonQueryKey>
  >({
    queryKey: getFormatSchedulesSeasonQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .Schedules(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatSchedulesSeason<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Schedules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Schedules']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['Schedules']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Schedules']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatSchedulesSeasonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['Schedules']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatSchedulesSeasonQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFormatScoresSeasonQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['Scores']>[0],
) {
  return ['{format}', '/{format}/Scores/{season}', params, params2] as const
}

export function getFormatScoresSeasonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Scores']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Scores']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['Scores']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['Scores']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Scores']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatScoresSeasonQueryKey>
  >({
    queryKey: getFormatScoresSeasonQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .Scores(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatScoresSeason<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Scores']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Scores']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['Scores']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Scores']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatScoresSeasonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['Scores']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatScoresSeasonQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFormatScoresByDateDateQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['ScoresByDate']>[0],
) {
  return ['{format}', '/{format}/ScoresByDate/{date}', params, params2] as const
}

export function getFormatScoresByDateDateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['ScoresByDate']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['ScoresByDate']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['ScoresByDate']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['ScoresByDate']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['ScoresByDate']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatScoresByDateDateQueryKey>
  >({
    queryKey: getFormatScoresByDateDateQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .ScoresByDate(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatScoresByDateDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['ScoresByDate']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['ScoresByDate']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['ScoresByDate']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['ScoresByDate']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatScoresByDateDateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['ScoresByDate']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatScoresByDateDateQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFormatScoresByWeekSeasonWeekQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['ScoresByWeek']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['ScoresByWeek']>>[0],
) {
  return ['{format}', '/{format}/ScoresByWeek/{season}/{week}', params, params2, params3] as const
}

export function getFormatScoresByWeekSeasonWeekQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['ScoresByWeek']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['ScoresByWeek']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['ScoresByWeek']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['ScoresByWeek']>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client>['ScoresByWeek']>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['ScoresByWeek']>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatScoresByWeekSeasonWeekQueryKey>
  >({
    queryKey: getFormatScoresByWeekSeasonWeekQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .ScoresByWeek(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatScoresByWeekSeasonWeek<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['ScoresByWeek']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['ScoresByWeek']>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['ScoresByWeek']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['ScoresByWeek']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['ScoresByWeek']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatScoresByWeekSeasonWeekQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['ScoresByWeek']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatScoresByWeekSeasonWeekQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getFormatSeasonLeagueLeadersSeasonPositionColumnQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['SeasonLeagueLeaders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['SeasonLeagueLeaders']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client>['SeasonLeagueLeaders']>>>[0],
) {
  return [
    '{format}',
    '/{format}/SeasonLeagueLeaders/{season}/{position}/{column}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getFormatSeasonLeagueLeadersSeasonPositionColumnQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['SeasonLeagueLeaders']>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['SeasonLeagueLeaders']>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['SeasonLeagueLeaders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['SeasonLeagueLeaders']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client>['SeasonLeagueLeaders']>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['SeasonLeagueLeaders']>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['SeasonLeagueLeaders']>>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatSeasonLeagueLeadersSeasonPositionColumnQueryKey>
  >({
    queryKey: getFormatSeasonLeagueLeadersSeasonPositionColumnQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .SeasonLeagueLeaders(params2)(params3)(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatSeasonLeagueLeadersSeasonPositionColumn<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['SeasonLeagueLeaders']>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['SeasonLeagueLeaders']>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['SeasonLeagueLeaders']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['SeasonLeagueLeaders']>>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['SeasonLeagueLeaders']>>
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client>['SeasonLeagueLeaders']>>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatSeasonLeagueLeadersSeasonPositionColumnQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['SeasonLeagueLeaders']>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatSeasonLeagueLeadersSeasonPositionColumnQueryOptions<TData, TError>(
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

export function getFormatSimulatedBoxScoresV3NumberofplaysQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['SimulatedBoxScoresV3']>[0],
) {
  return ['{format}', '/{format}/SimulatedBoxScoresV3/{numberofplays}', params, params2] as const
}

export function getFormatSimulatedBoxScoresV3NumberofplaysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['SimulatedBoxScoresV3']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['SimulatedBoxScoresV3']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['SimulatedBoxScoresV3']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['SimulatedBoxScoresV3']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['SimulatedBoxScoresV3']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatSimulatedBoxScoresV3NumberofplaysQueryKey>
  >({
    queryKey: getFormatSimulatedBoxScoresV3NumberofplaysQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .SimulatedBoxScoresV3(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatSimulatedBoxScoresV3Numberofplays<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['SimulatedBoxScoresV3']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['SimulatedBoxScoresV3']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['SimulatedBoxScoresV3']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['SimulatedBoxScoresV3']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatSimulatedBoxScoresV3NumberofplaysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['SimulatedBoxScoresV3']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatSimulatedBoxScoresV3NumberofplaysQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getFormatSimulatedScoresNumberofplaysQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['SimulatedScores']>[0],
) {
  return ['{format}', '/{format}/SimulatedScores/{numberofplays}', params, params2] as const
}

export function getFormatSimulatedScoresNumberofplaysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['SimulatedScores']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['SimulatedScores']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['SimulatedScores']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['SimulatedScores']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['SimulatedScores']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatSimulatedScoresNumberofplaysQueryKey>
  >({
    queryKey: getFormatSimulatedScoresNumberofplaysQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .SimulatedScores(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatSimulatedScoresNumberofplays<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['SimulatedScores']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['SimulatedScores']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['SimulatedScores']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['SimulatedScores']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatSimulatedScoresNumberofplaysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['SimulatedScores']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatSimulatedScoresNumberofplaysQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getFormatStadiumsQueryKey(params: Parameters<typeof client>[0]) {
  return ['{format}', '/{format}/Stadiums', params] as const
}

export function getFormatStadiumsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['Stadiums']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['Stadiums']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['Stadiums']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['Stadiums']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatStadiumsQueryKey>
  >({
    queryKey: getFormatStadiumsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).Stadiums.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFormatStadiums<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['Stadiums']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['Stadiums']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['Stadiums']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatStadiumsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['Stadiums']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFormatStadiumsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getFormatStandingsSeasonQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['Standings']>[0],
) {
  return ['{format}', '/{format}/Standings/{season}', params, params2] as const
}

export function getFormatStandingsSeasonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Standings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Standings']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['Standings']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['Standings']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Standings']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatStandingsSeasonQueryKey>
  >({
    queryKey: getFormatStandingsSeasonQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .Standings(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatStandingsSeason<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Standings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Standings']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['Standings']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Standings']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatStandingsSeasonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['Standings']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatStandingsSeasonQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFormatTeamGameStatsSeasonWeekQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['TeamGameStats']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['TeamGameStats']>>[0],
) {
  return ['{format}', '/{format}/TeamGameStats/{season}/{week}', params, params2, params3] as const
}

export function getFormatTeamGameStatsSeasonWeekQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['TeamGameStats']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['TeamGameStats']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['TeamGameStats']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['TeamGameStats']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['TeamGameStats']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['TeamGameStats']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatTeamGameStatsSeasonWeekQueryKey>
  >({
    queryKey: getFormatTeamGameStatsSeasonWeekQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .TeamGameStats(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatTeamGameStatsSeasonWeek<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['TeamGameStats']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['TeamGameStats']>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['TeamGameStats']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['TeamGameStats']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['TeamGameStats']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatTeamGameStatsSeasonWeekQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['TeamGameStats']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatTeamGameStatsSeasonWeekQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getFormatTeamGameStatsBySeasonSeasonTeamidNumberofgamesQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['TeamGameStatsBySeason']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['TeamGameStatsBySeason']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['TeamGameStatsBySeason']>>
  >[0],
) {
  return [
    '{format}',
    '/{format}/TeamGameStatsBySeason/{season}/{teamid}/{numberofgames}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getFormatTeamGameStatsBySeasonSeasonTeamidNumberofgamesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['TeamGameStatsBySeason']>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['TeamGameStatsBySeason']>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['TeamGameStatsBySeason']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['TeamGameStatsBySeason']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['TeamGameStatsBySeason']>>
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['TeamGameStatsBySeason']>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['TeamGameStatsBySeason']>>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatTeamGameStatsBySeasonSeasonTeamidNumberofgamesQueryKey>
  >({
    queryKey: getFormatTeamGameStatsBySeasonSeasonTeamidNumberofgamesQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .TeamGameStatsBySeason(params2)(params3)(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatTeamGameStatsBySeasonSeasonTeamidNumberofgames<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['TeamGameStatsBySeason']>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['TeamGameStatsBySeason']>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['TeamGameStatsBySeason']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['TeamGameStatsBySeason']>>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['TeamGameStatsBySeason']>>
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client>['TeamGameStatsBySeason']>>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatTeamGameStatsBySeasonSeasonTeamidNumberofgamesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['TeamGameStatsBySeason']>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatTeamGameStatsBySeasonSeasonTeamidNumberofgamesQueryOptions<TData, TError>(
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

export function getFormatTeamSeasonStatsSeasonQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['TeamSeasonStats']>[0],
) {
  return ['{format}', '/{format}/TeamSeasonStats/{season}', params, params2] as const
}

export function getFormatTeamSeasonStatsSeasonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['TeamSeasonStats']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['TeamSeasonStats']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['TeamSeasonStats']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['TeamSeasonStats']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['TeamSeasonStats']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatTeamSeasonStatsSeasonQueryKey>
  >({
    queryKey: getFormatTeamSeasonStatsSeasonQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .TeamSeasonStats(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatTeamSeasonStatsSeason<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['TeamSeasonStats']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['TeamSeasonStats']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['TeamSeasonStats']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['TeamSeasonStats']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatTeamSeasonStatsSeasonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['TeamSeasonStats']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatTeamSeasonStatsSeasonQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getFormatTeamsQueryKey(params: Parameters<typeof client>[0]) {
  return ['{format}', '/{format}/Teams', params] as const
}

export function getFormatTeamsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['Teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['Teams']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['Teams']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['Teams']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatTeamsQueryKey>
  >({
    queryKey: getFormatTeamsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).Teams.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFormatTeams<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['Teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['Teams']['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['Teams']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatTeamsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['Teams']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFormatTeamsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getFormatTeamsSeasonQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['Teams']>[0],
) {
  return ['{format}', '/{format}/Teams/{season}', params, params2] as const
}

export function getFormatTeamsSeasonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Teams']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Teams']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['Teams']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['Teams']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Teams']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatTeamsSeasonQueryKey>
  >({
    queryKey: getFormatTeamsSeasonQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .Teams(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatTeamsSeason<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Teams']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Teams']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['Teams']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Teams']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatTeamsSeasonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['Teams']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatTeamsSeasonQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFormatTimeframesTypeQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['Timeframes']>[0],
) {
  return ['{format}', '/{format}/Timeframes/{type}', params, params2] as const
}

export function getFormatTimeframesTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Timeframes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Timeframes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['Timeframes']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['Timeframes']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Timeframes']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatTimeframesTypeQueryKey>
  >({
    queryKey: getFormatTimeframesTypeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .Timeframes(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormatTimeframesType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Timeframes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Timeframes']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['Timeframes']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Timeframes']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatTimeframesTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['Timeframes']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatTimeframesTypeQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFormatUpcomingSeasonQueryKey(params: Parameters<typeof client>[0]) {
  return ['{format}', '/{format}/UpcomingSeason', params] as const
}

export function getFormatUpcomingSeasonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['UpcomingSeason']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['UpcomingSeason']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['UpcomingSeason']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['UpcomingSeason']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatUpcomingSeasonQueryKey>
  >({
    queryKey: getFormatUpcomingSeasonQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).UpcomingSeason.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFormatUpcomingSeason<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['UpcomingSeason']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['UpcomingSeason']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['UpcomingSeason']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatUpcomingSeasonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['UpcomingSeason']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatUpcomingSeasonQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFormatUpcomingWeekQueryKey(params: Parameters<typeof client>[0]) {
  return ['{format}', '/{format}/UpcomingWeek', params] as const
}

export function getFormatUpcomingWeekQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['UpcomingWeek']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['UpcomingWeek']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['UpcomingWeek']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['UpcomingWeek']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatUpcomingWeekQueryKey>
  >({
    queryKey: getFormatUpcomingWeekQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).UpcomingWeek.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFormatUpcomingWeek<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['UpcomingWeek']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['UpcomingWeek']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['UpcomingWeek']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormatUpcomingWeekQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['UpcomingWeek']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFormatUpcomingWeekQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
