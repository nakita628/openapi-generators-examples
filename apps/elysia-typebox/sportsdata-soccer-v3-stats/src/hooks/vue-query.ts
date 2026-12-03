import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getFormatKey() {
  return ['{format}'] as const
}

export function getFormatActiveMembershipsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
) {
  return ['{format}', '/{format}/ActiveMemberships', toValue(params)] as const
}

export function getFormatActiveMembershipsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['ActiveMemberships']['get']>[0],
) {
  return {
    queryKey: computed(() => getFormatActiveMembershipsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).ActiveMemberships.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFormatActiveMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['ActiveMemberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['ActiveMemberships']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['ActiveMemberships']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['ActiveMemberships']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatActiveMembershipsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['ActiveMemberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFormatActiveMembershipsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).ActiveMemberships.get({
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

export function getFormatAreasQueryKey(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
  return ['{format}', '/{format}/Areas', toValue(params)] as const
}

export function getFormatAreasQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['Areas']['get']>[0],
) {
  return {
    queryKey: computed(() => getFormatAreasQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).Areas.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFormatAreas<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['Areas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['Areas']['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['Areas']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['Areas']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatAreasQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['Areas']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFormatAreasQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).Areas.get({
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

export function getFormatBoxScoreGameidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['BoxScore']>[0]>,
) {
  return ['{format}', '/{format}/BoxScore/{gameid}', toValue(params), toValue(params2)] as const
}

export function getFormatBoxScoreGameidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['BoxScore']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['BoxScore']>['get']>[0],
) {
  return {
    queryKey: computed(() => getFormatBoxScoreGameidQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .BoxScore(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatBoxScoreGameid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['BoxScore']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['BoxScore']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['BoxScore']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['BoxScore']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['BoxScore']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatBoxScoreGameidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['BoxScore']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFormatBoxScoreGameidQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .BoxScore(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatBoxScoresDateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['BoxScores']>[0]>,
) {
  return ['{format}', '/{format}/BoxScores/{date}', toValue(params), toValue(params2)] as const
}

export function getFormatBoxScoresDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['BoxScores']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['BoxScores']>['get']>[0],
) {
  return {
    queryKey: computed(() => getFormatBoxScoresDateQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .BoxScores(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatBoxScoresDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['BoxScores']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['BoxScores']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['BoxScores']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['BoxScores']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['BoxScores']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatBoxScoresDateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['BoxScores']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFormatBoxScoresDateQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .BoxScores(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatBoxScoresByCompetitionCompetitionDateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['BoxScoresByCompetition']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['BoxScoresByCompetition']>>[0]
  >,
) {
  return [
    '{format}',
    '/{format}/BoxScoresByCompetition/{competition}/{date}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getFormatBoxScoresByCompetitionCompetitionDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['BoxScoresByCompetition']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['BoxScoresByCompetition']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['BoxScoresByCompetition']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getFormatBoxScoresByCompetitionCompetitionDateQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .BoxScoresByCompetition(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatBoxScoresByCompetitionCompetitionDate<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['BoxScoresByCompetition']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['BoxScoresByCompetition']>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['BoxScoresByCompetition']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['BoxScoresByCompetition']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client>['BoxScoresByCompetition']>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client>['BoxScoresByCompetition']>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatBoxScoresByCompetitionCompetitionDateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['BoxScoresByCompetition']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getFormatBoxScoresByCompetitionCompetitionDateQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .BoxScoresByCompetition(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatBoxScoresDeltaDateMinutesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['BoxScoresDelta']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client>['BoxScoresDelta']>>[0]>,
) {
  return [
    '{format}',
    '/{format}/BoxScoresDelta/{date}/{minutes}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getFormatBoxScoresDeltaDateMinutesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['BoxScoresDelta']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client>['BoxScoresDelta']>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['BoxScoresDelta']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getFormatBoxScoresDeltaDateMinutesQueryKey(params, params2, params3)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .BoxScoresDelta(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatBoxScoresDeltaDateMinutes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['BoxScoresDelta']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['BoxScoresDelta']>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['BoxScoresDelta']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client>['BoxScoresDelta']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['BoxScoresDelta']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['BoxScoresDelta']>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatBoxScoresDeltaDateMinutesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['BoxScoresDelta']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getFormatBoxScoresDeltaDateMinutesQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .BoxScoresDelta(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatBoxScoresDeltaByCompetitionCompetitionDateMinutesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['BoxScoresDeltaByCompetition']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['BoxScoresDeltaByCompetition']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client>['BoxScoresDeltaByCompetition']>>>[0]
  >,
) {
  return [
    '{format}',
    '/{format}/BoxScoresDeltaByCompetition/{competition}/{date}/{minutes}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getFormatBoxScoresDeltaByCompetitionCompetitionDateMinutesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['BoxScoresDeltaByCompetition']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['BoxScoresDeltaByCompetition']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client>['BoxScoresDeltaByCompetition']>>>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client>['BoxScoresDeltaByCompetition']>>
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getFormatBoxScoresDeltaByCompetitionCompetitionDateMinutesQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .BoxScoresDeltaByCompetition(toValue(params2))(toValue(params3))(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatBoxScoresDeltaByCompetitionCompetitionDateMinutes<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['BoxScoresDeltaByCompetition']>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['BoxScoresDeltaByCompetition']>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['BoxScoresDeltaByCompetition']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['BoxScoresDeltaByCompetition']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client>['BoxScoresDeltaByCompetition']>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client>['BoxScoresDeltaByCompetition']>>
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
                  ReturnType<ReturnType<ReturnType<typeof client>['BoxScoresDeltaByCompetition']>>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatBoxScoresDeltaByCompetitionCompetitionDateMinutesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['BoxScoresDeltaByCompetition']>>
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
        getFormatBoxScoresDeltaByCompetitionCompetitionDateMinutesQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .BoxScoresDeltaByCompetition(toValue(params2))(toValue(params3))(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatCompetitionDetailsCompetitionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['CompetitionDetails']>[0]>,
) {
  return [
    '{format}',
    '/{format}/CompetitionDetails/{competition}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getFormatCompetitionDetailsCompetitionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['CompetitionDetails']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['CompetitionDetails']>['get']>[0],
) {
  return {
    queryKey: computed(() => getFormatCompetitionDetailsCompetitionQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .CompetitionDetails(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatCompetitionDetailsCompetition<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['CompetitionDetails']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['CompetitionDetails']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['CompetitionDetails']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['CompetitionDetails']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['CompetitionDetails']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatCompetitionDetailsCompetitionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['CompetitionDetails']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFormatCompetitionDetailsCompetitionQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .CompetitionDetails(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatCompetitionHierarchyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
) {
  return ['{format}', '/{format}/CompetitionHierarchy', toValue(params)] as const
}

export function getFormatCompetitionHierarchyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['CompetitionHierarchy']['get']>[0],
) {
  return {
    queryKey: computed(() => getFormatCompetitionHierarchyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).CompetitionHierarchy.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFormatCompetitionHierarchy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['CompetitionHierarchy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['CompetitionHierarchy']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['CompetitionHierarchy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['CompetitionHierarchy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatCompetitionHierarchyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['CompetitionHierarchy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFormatCompetitionHierarchyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).CompetitionHierarchy.get({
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

export function getFormatCompetitionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
) {
  return ['{format}', '/{format}/Competitions', toValue(params)] as const
}

export function getFormatCompetitionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['Competitions']['get']>[0],
) {
  return {
    queryKey: computed(() => getFormatCompetitionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).Competitions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFormatCompetitions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['Competitions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['Competitions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['Competitions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['Competitions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatCompetitionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['Competitions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFormatCompetitionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).Competitions.get({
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

export function getFormatGamesByDateDateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['GamesByDate']>[0]>,
) {
  return ['{format}', '/{format}/GamesByDate/{date}', toValue(params), toValue(params2)] as const
}

export function getFormatGamesByDateDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['GamesByDate']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['GamesByDate']>['get']>[0],
) {
  return {
    queryKey: computed(() => getFormatGamesByDateDateQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .GamesByDate(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatGamesByDateDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['GamesByDate']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['GamesByDate']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['GamesByDate']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['GamesByDate']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['GamesByDate']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatGamesByDateDateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['GamesByDate']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFormatGamesByDateDateQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .GamesByDate(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatHistoricalMembershipsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
) {
  return ['{format}', '/{format}/HistoricalMemberships', toValue(params)] as const
}

export function getFormatHistoricalMembershipsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['HistoricalMemberships']['get']>[0],
) {
  return {
    queryKey: computed(() => getFormatHistoricalMembershipsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).HistoricalMemberships.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFormatHistoricalMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['HistoricalMemberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['HistoricalMemberships']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['HistoricalMemberships']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['HistoricalMemberships']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatHistoricalMembershipsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['HistoricalMemberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFormatHistoricalMembershipsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).HistoricalMemberships.get({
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

export function getFormatHistoricalMembershipsByCompetitionCompetitionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['HistoricalMembershipsByCompetition']>[0]
  >,
) {
  return [
    '{format}',
    '/{format}/HistoricalMembershipsByCompetition/{competition}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getFormatHistoricalMembershipsByCompetitionCompetitionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['HistoricalMembershipsByCompetition']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['HistoricalMembershipsByCompetition']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getFormatHistoricalMembershipsByCompetitionCompetitionQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .HistoricalMembershipsByCompetition(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatHistoricalMembershipsByCompetitionCompetition<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['HistoricalMembershipsByCompetition']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['HistoricalMembershipsByCompetition']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['HistoricalMembershipsByCompetition']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['HistoricalMembershipsByCompetition']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['HistoricalMembershipsByCompetition']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatHistoricalMembershipsByCompetitionCompetitionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['HistoricalMembershipsByCompetition']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getFormatHistoricalMembershipsByCompetitionCompetitionQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .HistoricalMembershipsByCompetition(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatHistoricalMembershipsByTeamTeamidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['HistoricalMembershipsByTeam']>[0]
  >,
) {
  return [
    '{format}',
    '/{format}/HistoricalMembershipsByTeam/{teamid}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getFormatHistoricalMembershipsByTeamTeamidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['HistoricalMembershipsByTeam']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['HistoricalMembershipsByTeam']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getFormatHistoricalMembershipsByTeamTeamidQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .HistoricalMembershipsByTeam(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatHistoricalMembershipsByTeamTeamid<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['HistoricalMembershipsByTeam']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['HistoricalMembershipsByTeam']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['HistoricalMembershipsByTeam']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['HistoricalMembershipsByTeam']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['HistoricalMembershipsByTeam']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatHistoricalMembershipsByTeamTeamidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['HistoricalMembershipsByTeam']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFormatHistoricalMembershipsByTeamTeamidQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .HistoricalMembershipsByTeam(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatMembershipsByCompetitionCompetitionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['MembershipsByCompetition']>[0]>,
) {
  return [
    '{format}',
    '/{format}/MembershipsByCompetition/{competition}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getFormatMembershipsByCompetitionCompetitionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['MembershipsByCompetition']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['MembershipsByCompetition']>['get']>[0],
) {
  return {
    queryKey: computed(() => getFormatMembershipsByCompetitionCompetitionQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .MembershipsByCompetition(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatMembershipsByCompetitionCompetition<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['MembershipsByCompetition']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['MembershipsByCompetition']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['MembershipsByCompetition']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['MembershipsByCompetition']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['MembershipsByCompetition']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatMembershipsByCompetitionCompetitionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['MembershipsByCompetition']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getFormatMembershipsByCompetitionCompetitionQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .MembershipsByCompetition(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatMembershipsByTeamTeamidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['MembershipsByTeam']>[0]>,
) {
  return [
    '{format}',
    '/{format}/MembershipsByTeam/{teamid}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getFormatMembershipsByTeamTeamidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['MembershipsByTeam']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['MembershipsByTeam']>['get']>[0],
) {
  return {
    queryKey: computed(() => getFormatMembershipsByTeamTeamidQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .MembershipsByTeam(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatMembershipsByTeamTeamid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['MembershipsByTeam']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['MembershipsByTeam']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['MembershipsByTeam']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['MembershipsByTeam']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['MembershipsByTeam']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatMembershipsByTeamTeamidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['MembershipsByTeam']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFormatMembershipsByTeamTeamidQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .MembershipsByTeam(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatPlayerPlayeridQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['Player']>[0]>,
) {
  return ['{format}', '/{format}/Player/{playerid}', toValue(params), toValue(params2)] as const
}

export function getFormatPlayerPlayeridQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['Player']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['Player']>['get']>[0],
) {
  return {
    queryKey: computed(() => getFormatPlayerPlayeridQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .Player(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatPlayerPlayerid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Player']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Player']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['Player']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Player']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Player']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatPlayerPlayeridQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['Player']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFormatPlayerPlayeridQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .Player(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatPlayerGameStatsByDateDateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['PlayerGameStatsByDate']>[0]>,
) {
  return [
    '{format}',
    '/{format}/PlayerGameStatsByDate/{date}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getFormatPlayerGameStatsByDateDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['PlayerGameStatsByDate']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['PlayerGameStatsByDate']>['get']>[0],
) {
  return {
    queryKey: computed(() => getFormatPlayerGameStatsByDateDateQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .PlayerGameStatsByDate(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatPlayerGameStatsByDateDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByDate']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByDate']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['PlayerGameStatsByDate']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByDate']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByDate']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatPlayerGameStatsByDateDateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['PlayerGameStatsByDate']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFormatPlayerGameStatsByDateDateQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .PlayerGameStatsByDate(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatPlayerGameStatsByPlayerDatePlayeridQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['PlayerGameStatsByPlayer']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['PlayerGameStatsByPlayer']>>[0]
  >,
) {
  return [
    '{format}',
    '/{format}/PlayerGameStatsByPlayer/{date}/{playerid}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getFormatPlayerGameStatsByPlayerDatePlayeridQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['PlayerGameStatsByPlayer']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['PlayerGameStatsByPlayer']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByPlayer']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getFormatPlayerGameStatsByPlayerDatePlayeridQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .PlayerGameStatsByPlayer(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatPlayerGameStatsByPlayerDatePlayerid<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByPlayer']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByPlayer']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['PlayerGameStatsByPlayer']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['PlayerGameStatsByPlayer']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByPlayer']>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByPlayer']>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatPlayerGameStatsByPlayerDatePlayeridQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameStatsByPlayer']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getFormatPlayerGameStatsByPlayerDatePlayeridQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .PlayerGameStatsByPlayer(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatPlayerSeasonStatsRoundidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['PlayerSeasonStats']>[0]>,
) {
  return [
    '{format}',
    '/{format}/PlayerSeasonStats/{roundid}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getFormatPlayerSeasonStatsRoundidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['PlayerSeasonStats']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['PlayerSeasonStats']>['get']>[0],
) {
  return {
    queryKey: computed(() => getFormatPlayerSeasonStatsRoundidQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .PlayerSeasonStats(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatPlayerSeasonStatsRoundid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonStats']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonStats']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['PlayerSeasonStats']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonStats']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonStats']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatPlayerSeasonStatsRoundidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['PlayerSeasonStats']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFormatPlayerSeasonStatsRoundidQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .PlayerSeasonStats(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatPlayerSeasonStatsByPlayerRoundidPlayeridQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['PlayerSeasonStatsByPlayer']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['PlayerSeasonStatsByPlayer']>>[0]
  >,
) {
  return [
    '{format}',
    '/{format}/PlayerSeasonStatsByPlayer/{roundid}/{playerid}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getFormatPlayerSeasonStatsByPlayerRoundidPlayeridQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['PlayerSeasonStatsByPlayer']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['PlayerSeasonStatsByPlayer']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonStatsByPlayer']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getFormatPlayerSeasonStatsByPlayerRoundidPlayeridQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .PlayerSeasonStatsByPlayer(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatPlayerSeasonStatsByPlayerRoundidPlayerid<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonStatsByPlayer']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonStatsByPlayer']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['PlayerSeasonStatsByPlayer']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['PlayerSeasonStatsByPlayer']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['PlayerSeasonStatsByPlayer']>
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
                  ReturnType<ReturnType<typeof client>['PlayerSeasonStatsByPlayer']>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatPlayerSeasonStatsByPlayerRoundidPlayeridQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonStatsByPlayer']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getFormatPlayerSeasonStatsByPlayerRoundidPlayeridQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .PlayerSeasonStatsByPlayer(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatPlayerSeasonStatsByTeamRoundidTeamQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['PlayerSeasonStatsByTeam']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['PlayerSeasonStatsByTeam']>>[0]
  >,
) {
  return [
    '{format}',
    '/{format}/PlayerSeasonStatsByTeam/{roundid}/{team}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getFormatPlayerSeasonStatsByTeamRoundidTeamQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['PlayerSeasonStatsByTeam']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['PlayerSeasonStatsByTeam']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonStatsByTeam']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getFormatPlayerSeasonStatsByTeamRoundidTeamQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .PlayerSeasonStatsByTeam(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatPlayerSeasonStatsByTeamRoundidTeam<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['PlayerSeasonStatsByTeam']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['PlayerSeasonStatsByTeam']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonStatsByTeam']>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatPlayerSeasonStatsByTeamRoundidTeamQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonStatsByTeam']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getFormatPlayerSeasonStatsByTeamRoundidTeamQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .PlayerSeasonStatsByTeam(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatPlayersQueryKey(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
  return ['{format}', '/{format}/Players', toValue(params)] as const
}

export function getFormatPlayersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['Players']['get']>[0],
) {
  return {
    queryKey: computed(() => getFormatPlayersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).Players.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFormatPlayers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['Players']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['Players']['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['Players']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['Players']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatPlayersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['Players']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFormatPlayersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).Players.get({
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

export function getFormatPlayersByTeamTeamidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['PlayersByTeam']>[0]>,
) {
  return [
    '{format}',
    '/{format}/PlayersByTeam/{teamid}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getFormatPlayersByTeamTeamidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['PlayersByTeam']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['PlayersByTeam']>['get']>[0],
) {
  return {
    queryKey: computed(() => getFormatPlayersByTeamTeamidQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .PlayersByTeam(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatPlayersByTeamTeamid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['PlayersByTeam']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['PlayersByTeam']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['PlayersByTeam']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['PlayersByTeam']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['PlayersByTeam']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatPlayersByTeamTeamidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['PlayersByTeam']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFormatPlayersByTeamTeamidQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .PlayersByTeam(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatRecentlyChangedMembershipsDaysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['RecentlyChangedMemberships']>[0]>,
) {
  return [
    '{format}',
    '/{format}/RecentlyChangedMemberships/{days}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getFormatRecentlyChangedMembershipsDaysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['RecentlyChangedMemberships']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['RecentlyChangedMemberships']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getFormatRecentlyChangedMembershipsDaysQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .RecentlyChangedMemberships(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatRecentlyChangedMembershipsDays<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['RecentlyChangedMemberships']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['RecentlyChangedMemberships']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['RecentlyChangedMemberships']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['RecentlyChangedMemberships']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['RecentlyChangedMemberships']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatRecentlyChangedMembershipsDaysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['RecentlyChangedMemberships']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFormatRecentlyChangedMembershipsDaysQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .RecentlyChangedMemberships(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatScheduleRoundidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['Schedule']>[0]>,
) {
  return ['{format}', '/{format}/Schedule/{roundid}', toValue(params), toValue(params2)] as const
}

export function getFormatScheduleRoundidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['Schedule']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['Schedule']>['get']>[0],
) {
  return {
    queryKey: computed(() => getFormatScheduleRoundidQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .Schedule(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatScheduleRoundid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Schedule']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Schedule']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['Schedule']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Schedule']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Schedule']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatScheduleRoundidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['Schedule']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFormatScheduleRoundidQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .Schedule(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatSeasonTeamsSeasonidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['SeasonTeams']>[0]>,
) {
  return [
    '{format}',
    '/{format}/SeasonTeams/{seasonid}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getFormatSeasonTeamsSeasonidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['SeasonTeams']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['SeasonTeams']>['get']>[0],
) {
  return {
    queryKey: computed(() => getFormatSeasonTeamsSeasonidQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .SeasonTeams(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatSeasonTeamsSeasonid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['SeasonTeams']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['SeasonTeams']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['SeasonTeams']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['SeasonTeams']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['SeasonTeams']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatSeasonTeamsSeasonidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['SeasonTeams']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFormatSeasonTeamsSeasonidQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .SeasonTeams(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatStandingsRoundidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['Standings']>[0]>,
) {
  return ['{format}', '/{format}/Standings/{roundid}', toValue(params), toValue(params2)] as const
}

export function getFormatStandingsRoundidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['Standings']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['Standings']>['get']>[0],
) {
  return {
    queryKey: computed(() => getFormatStandingsRoundidQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .Standings(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatStandingsRoundid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Standings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Standings']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['Standings']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Standings']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Standings']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatStandingsRoundidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['Standings']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFormatStandingsRoundidQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .Standings(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatTeamGameStatsByDateDateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['TeamGameStatsByDate']>[0]>,
) {
  return [
    '{format}',
    '/{format}/TeamGameStatsByDate/{date}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getFormatTeamGameStatsByDateDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['TeamGameStatsByDate']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['TeamGameStatsByDate']>['get']>[0],
) {
  return {
    queryKey: computed(() => getFormatTeamGameStatsByDateDateQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .TeamGameStatsByDate(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatTeamGameStatsByDateDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['TeamGameStatsByDate']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['TeamGameStatsByDate']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['TeamGameStatsByDate']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['TeamGameStatsByDate']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['TeamGameStatsByDate']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatTeamGameStatsByDateDateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['TeamGameStatsByDate']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFormatTeamGameStatsByDateDateQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .TeamGameStatsByDate(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatTeamSeasonStatsRoundidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['TeamSeasonStats']>[0]>,
) {
  return [
    '{format}',
    '/{format}/TeamSeasonStats/{roundid}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getFormatTeamSeasonStatsRoundidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['TeamSeasonStats']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['TeamSeasonStats']>['get']>[0],
) {
  return {
    queryKey: computed(() => getFormatTeamSeasonStatsRoundidQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .TeamSeasonStats(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatTeamSeasonStatsRoundid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['TeamSeasonStats']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['TeamSeasonStats']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['TeamSeasonStats']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['TeamSeasonStats']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['TeamSeasonStats']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatTeamSeasonStatsRoundidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['TeamSeasonStats']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFormatTeamSeasonStatsRoundidQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .TeamSeasonStats(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatTeamsQueryKey(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
  return ['{format}', '/{format}/Teams', toValue(params)] as const
}

export function getFormatTeamsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['Teams']['get']>[0],
) {
  return {
    queryKey: computed(() => getFormatTeamsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).Teams.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFormatTeams<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['Teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['Teams']['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['Teams']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['Teams']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatTeamsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['Teams']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFormatTeamsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).Teams.get({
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

export function getFormatUpcomingDfsSlatesByCompetitionCompetitionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['UpcomingDfsSlatesByCompetition']>[0]
  >,
) {
  return [
    '{format}',
    '/{format}/UpcomingDfsSlatesByCompetition/{competitionId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getFormatUpcomingDfsSlatesByCompetitionCompetitionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['UpcomingDfsSlatesByCompetition']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['UpcomingDfsSlatesByCompetition']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getFormatUpcomingDfsSlatesByCompetitionCompetitionIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .UpcomingDfsSlatesByCompetition(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatUpcomingDfsSlatesByCompetitionCompetitionId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['UpcomingDfsSlatesByCompetition']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['UpcomingDfsSlatesByCompetition']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['UpcomingDfsSlatesByCompetition']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['UpcomingDfsSlatesByCompetition']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['UpcomingDfsSlatesByCompetition']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatUpcomingDfsSlatesByCompetitionCompetitionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['UpcomingDfsSlatesByCompetition']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getFormatUpcomingDfsSlatesByCompetitionCompetitionIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .UpcomingDfsSlatesByCompetition(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatUpcomingScheduleByPlayerPlayeridQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['UpcomingScheduleByPlayer']>[0]>,
) {
  return [
    '{format}',
    '/{format}/UpcomingScheduleByPlayer/{playerid}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getFormatUpcomingScheduleByPlayerPlayeridQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['UpcomingScheduleByPlayer']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['UpcomingScheduleByPlayer']>['get']>[0],
) {
  return {
    queryKey: computed(() => getFormatUpcomingScheduleByPlayerPlayeridQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .UpcomingScheduleByPlayer(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatUpcomingScheduleByPlayerPlayerid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['UpcomingScheduleByPlayer']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['UpcomingScheduleByPlayer']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['UpcomingScheduleByPlayer']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['UpcomingScheduleByPlayer']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['UpcomingScheduleByPlayer']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatUpcomingScheduleByPlayerPlayeridQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['UpcomingScheduleByPlayer']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFormatUpcomingScheduleByPlayerPlayeridQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .UpcomingScheduleByPlayer(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatVenuesQueryKey(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
  return ['{format}', '/{format}/Venues', toValue(params)] as const
}

export function getFormatVenuesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['Venues']['get']>[0],
) {
  return {
    queryKey: computed(() => getFormatVenuesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).Venues.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFormatVenues<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['Venues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['Venues']['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['Venues']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['Venues']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatVenuesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['Venues']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFormatVenuesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).Venues.get({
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
