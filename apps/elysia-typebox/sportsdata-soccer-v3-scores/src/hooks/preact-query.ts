import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getFormatKey() {
  return ['{format}'] as const
}

export function getFormatActiveMembershipsQueryKey(params: Parameters<typeof client>[0]) {
  return ['{format}', '/{format}/ActiveMemberships', params] as const
}

export function getFormatActiveMembershipsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['ActiveMemberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['ActiveMemberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['ActiveMemberships']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['ActiveMemberships']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatActiveMembershipsQueryKey>
  >({
    queryKey: getFormatActiveMembershipsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).ActiveMemberships.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['ActiveMemberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatActiveMembershipsQueryKey>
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
      ...getFormatActiveMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFormatActiveMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['ActiveMemberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['ActiveMemberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['ActiveMemberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatActiveMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['ActiveMemberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFormatActiveMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFormatAreasQueryKey(params: Parameters<typeof client>[0]) {
  return ['{format}', '/{format}/Areas', params] as const
}

export function getFormatAreasQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['Areas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['Areas']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['Areas']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['Areas']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatAreasQueryKey>
  >({
    queryKey: getFormatAreasQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).Areas.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFormatAreas<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['Areas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['Areas']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['Areas']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatAreasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['Areas']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFormatAreasQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFormatAreas<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['Areas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['Areas']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['Areas']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatAreasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['Areas']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFormatAreasQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFormatCanceledMembershipsQueryKey(params: Parameters<typeof client>[0]) {
  return ['{format}', '/{format}/CanceledMemberships', params] as const
}

export function getFormatCanceledMembershipsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['CanceledMemberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['CanceledMemberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['CanceledMemberships']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['CanceledMemberships']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatCanceledMembershipsQueryKey>
  >({
    queryKey: getFormatCanceledMembershipsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).CanceledMemberships.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFormatCanceledMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['CanceledMemberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['CanceledMemberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['CanceledMemberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatCanceledMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['CanceledMemberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFormatCanceledMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFormatCanceledMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['CanceledMemberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['CanceledMemberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['CanceledMemberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatCanceledMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['CanceledMemberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFormatCanceledMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFormatCompetitionDetailsCompetitionQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['CompetitionDetails']>[0],
) {
  return ['{format}', '/{format}/CompetitionDetails/{competition}', params, params2] as const
}

export function getFormatCompetitionDetailsCompetitionQueryOptions<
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['CompetitionDetails']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['CompetitionDetails']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['CompetitionDetails']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatCompetitionDetailsCompetitionQueryKey>
  >({
    queryKey: getFormatCompetitionDetailsCompetitionQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .CompetitionDetails(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['CompetitionDetails']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['CompetitionDetails']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatCompetitionDetailsCompetitionQueryKey>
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
      ...getFormatCompetitionDetailsCompetitionQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFormatCompetitionDetailsCompetition<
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['CompetitionDetails']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['CompetitionDetails']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatCompetitionDetailsCompetitionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['CompetitionDetails']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFormatCompetitionDetailsCompetitionQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFormatCompetitionHierarchyQueryKey(params: Parameters<typeof client>[0]) {
  return ['{format}', '/{format}/CompetitionHierarchy', params] as const
}

export function getFormatCompetitionHierarchyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['CompetitionHierarchy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['CompetitionHierarchy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['CompetitionHierarchy']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['CompetitionHierarchy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatCompetitionHierarchyQueryKey>
  >({
    queryKey: getFormatCompetitionHierarchyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).CompetitionHierarchy.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['CompetitionHierarchy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatCompetitionHierarchyQueryKey>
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
      ...getFormatCompetitionHierarchyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFormatCompetitionHierarchy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['CompetitionHierarchy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['CompetitionHierarchy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['CompetitionHierarchy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatCompetitionHierarchyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['CompetitionHierarchy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFormatCompetitionHierarchyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFormatCompetitionsQueryKey(params: Parameters<typeof client>[0]) {
  return ['{format}', '/{format}/Competitions', params] as const
}

export function getFormatCompetitionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['Competitions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['Competitions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['Competitions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['Competitions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatCompetitionsQueryKey>
  >({
    queryKey: getFormatCompetitionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).Competitions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['Competitions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatCompetitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['Competitions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFormatCompetitionsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFormatCompetitions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['Competitions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['Competitions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['Competitions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatCompetitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['Competitions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFormatCompetitionsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFormatGamesByDateDateQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['GamesByDate']>[0],
) {
  return ['{format}', '/{format}/GamesByDate/{date}', params, params2] as const
}

export function getFormatGamesByDateDateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['GamesByDate']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['GamesByDate']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['GamesByDate']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['GamesByDate']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['GamesByDate']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatGamesByDateDateQueryKey>
  >({
    queryKey: getFormatGamesByDateDateQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .GamesByDate(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['GamesByDate']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['GamesByDate']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatGamesByDateDateQueryKey>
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
      ...getFormatGamesByDateDateQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFormatGamesByDateDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['GamesByDate']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['GamesByDate']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['GamesByDate']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['GamesByDate']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatGamesByDateDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['GamesByDate']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFormatGamesByDateDateQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFormatHistoricalMembershipsQueryKey(params: Parameters<typeof client>[0]) {
  return ['{format}', '/{format}/HistoricalMemberships', params] as const
}

export function getFormatHistoricalMembershipsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['HistoricalMemberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['HistoricalMemberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['HistoricalMemberships']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['HistoricalMemberships']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatHistoricalMembershipsQueryKey>
  >({
    queryKey: getFormatHistoricalMembershipsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).HistoricalMemberships.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['HistoricalMemberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatHistoricalMembershipsQueryKey>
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
      ...getFormatHistoricalMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFormatHistoricalMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['HistoricalMemberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['HistoricalMemberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['HistoricalMemberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatHistoricalMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['HistoricalMemberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFormatHistoricalMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFormatHistoricalMembershipsByCompetitionCompetitionQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['HistoricalMembershipsByCompetition']>[0],
) {
  return [
    '{format}',
    '/{format}/HistoricalMembershipsByCompetition/{competition}',
    params,
    params2,
  ] as const
}

export function getFormatHistoricalMembershipsByCompetitionCompetitionQueryOptions<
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['HistoricalMembershipsByCompetition']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['HistoricalMembershipsByCompetition']>['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getFormatHistoricalMembershipsByCompetitionCompetitionQueryKey>
  >({
    queryKey: getFormatHistoricalMembershipsByCompetitionCompetitionQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .HistoricalMembershipsByCompetition(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['HistoricalMembershipsByCompetition']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getFormatHistoricalMembershipsByCompetitionCompetitionQueryKey>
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
      ...getFormatHistoricalMembershipsByCompetitionCompetitionQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFormatHistoricalMembershipsByCompetitionCompetition<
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['HistoricalMembershipsByCompetition']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getFormatHistoricalMembershipsByCompetitionCompetitionQueryKey>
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
  return useSuspenseQuery(
    {
      ...getFormatHistoricalMembershipsByCompetitionCompetitionQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFormatHistoricalMembershipsByTeamTeamidQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['HistoricalMembershipsByTeam']>[0],
) {
  return ['{format}', '/{format}/HistoricalMembershipsByTeam/{teamid}', params, params2] as const
}

export function getFormatHistoricalMembershipsByTeamTeamidQueryOptions<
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['HistoricalMembershipsByTeam']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['HistoricalMembershipsByTeam']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['HistoricalMembershipsByTeam']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatHistoricalMembershipsByTeamTeamidQueryKey>
  >({
    queryKey: getFormatHistoricalMembershipsByTeamTeamidQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .HistoricalMembershipsByTeam(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['HistoricalMembershipsByTeam']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['HistoricalMembershipsByTeam']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatHistoricalMembershipsByTeamTeamidQueryKey>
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
      ...getFormatHistoricalMembershipsByTeamTeamidQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFormatHistoricalMembershipsByTeamTeamid<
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['HistoricalMembershipsByTeam']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['HistoricalMembershipsByTeam']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatHistoricalMembershipsByTeamTeamidQueryKey>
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
  return useSuspenseQuery(
    {
      ...getFormatHistoricalMembershipsByTeamTeamidQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFormatMembershipsByCompetitionCompetitionQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['MembershipsByCompetition']>[0],
) {
  return ['{format}', '/{format}/MembershipsByCompetition/{competition}', params, params2] as const
}

export function getFormatMembershipsByCompetitionCompetitionQueryOptions<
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['MembershipsByCompetition']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['MembershipsByCompetition']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['MembershipsByCompetition']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatMembershipsByCompetitionCompetitionQueryKey>
  >({
    queryKey: getFormatMembershipsByCompetitionCompetitionQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .MembershipsByCompetition(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['MembershipsByCompetition']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['MembershipsByCompetition']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatMembershipsByCompetitionCompetitionQueryKey>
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
      ...getFormatMembershipsByCompetitionCompetitionQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFormatMembershipsByCompetitionCompetition<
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['MembershipsByCompetition']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['MembershipsByCompetition']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatMembershipsByCompetitionCompetitionQueryKey>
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
  return useSuspenseQuery(
    {
      ...getFormatMembershipsByCompetitionCompetitionQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFormatMembershipsByTeamTeamidQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['MembershipsByTeam']>[0],
) {
  return ['{format}', '/{format}/MembershipsByTeam/{teamid}', params, params2] as const
}

export function getFormatMembershipsByTeamTeamidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['MembershipsByTeam']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['MembershipsByTeam']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['MembershipsByTeam']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['MembershipsByTeam']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['MembershipsByTeam']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatMembershipsByTeamTeamidQueryKey>
  >({
    queryKey: getFormatMembershipsByTeamTeamidQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .MembershipsByTeam(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['MembershipsByTeam']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['MembershipsByTeam']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatMembershipsByTeamTeamidQueryKey>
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
      ...getFormatMembershipsByTeamTeamidQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFormatMembershipsByTeamTeamid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['MembershipsByTeam']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['MembershipsByTeam']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['MembershipsByTeam']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['MembershipsByTeam']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatMembershipsByTeamTeamidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['MembershipsByTeam']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFormatMembershipsByTeamTeamidQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['Player']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Player']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatPlayerPlayeridQueryKey>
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
      ...getFormatPlayerPlayeridQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFormatPlayerPlayerid<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Player']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatPlayerPlayeridQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['Player']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFormatPlayerPlayeridQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useFormatPlayers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['Players']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['Players']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['Players']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatPlayersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['Players']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFormatPlayersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFormatPlayers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['Players']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['Players']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['Players']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatPlayersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['Players']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFormatPlayersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFormatPlayersByTeamTeamidQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayersByTeam']>[0],
) {
  return ['{format}', '/{format}/PlayersByTeam/{teamid}', params, params2] as const
}

export function getFormatPlayersByTeamTeamidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['PlayersByTeam']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['PlayersByTeam']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayersByTeam']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['PlayersByTeam']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['PlayersByTeam']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatPlayersByTeamTeamidQueryKey>
  >({
    queryKey: getFormatPlayersByTeamTeamidQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .PlayersByTeam(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayersByTeam']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['PlayersByTeam']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatPlayersByTeamTeamidQueryKey>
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
      ...getFormatPlayersByTeamTeamidQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFormatPlayersByTeamTeamid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['PlayersByTeam']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['PlayersByTeam']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayersByTeam']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['PlayersByTeam']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatPlayersByTeamTeamidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['PlayersByTeam']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFormatPlayersByTeamTeamidQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFormatRecentlyChangedMembershipsDaysQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['RecentlyChangedMemberships']>[0],
) {
  return ['{format}', '/{format}/RecentlyChangedMemberships/{days}', params, params2] as const
}

export function getFormatRecentlyChangedMembershipsDaysQueryOptions<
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['RecentlyChangedMemberships']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['RecentlyChangedMemberships']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['RecentlyChangedMemberships']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatRecentlyChangedMembershipsDaysQueryKey>
  >({
    queryKey: getFormatRecentlyChangedMembershipsDaysQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .RecentlyChangedMemberships(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['RecentlyChangedMemberships']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['RecentlyChangedMemberships']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatRecentlyChangedMembershipsDaysQueryKey>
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
      ...getFormatRecentlyChangedMembershipsDaysQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFormatRecentlyChangedMembershipsDays<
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['RecentlyChangedMemberships']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['RecentlyChangedMemberships']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatRecentlyChangedMembershipsDaysQueryKey>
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
  return useSuspenseQuery(
    {
      ...getFormatRecentlyChangedMembershipsDaysQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFormatScheduleRoundidQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['Schedule']>[0],
) {
  return ['{format}', '/{format}/Schedule/{roundid}', params, params2] as const
}

export function getFormatScheduleRoundidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Schedule']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Schedule']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['Schedule']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['Schedule']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Schedule']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatScheduleRoundidQueryKey>
  >({
    queryKey: getFormatScheduleRoundidQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .Schedule(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['Schedule']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Schedule']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatScheduleRoundidQueryKey>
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
      ...getFormatScheduleRoundidQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFormatScheduleRoundid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Schedule']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Schedule']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['Schedule']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Schedule']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatScheduleRoundidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['Schedule']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFormatScheduleRoundidQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFormatSeasonTeamsSeasonidQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['SeasonTeams']>[0],
) {
  return ['{format}', '/{format}/SeasonTeams/{seasonid}', params, params2] as const
}

export function getFormatSeasonTeamsSeasonidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['SeasonTeams']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['SeasonTeams']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['SeasonTeams']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['SeasonTeams']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['SeasonTeams']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatSeasonTeamsSeasonidQueryKey>
  >({
    queryKey: getFormatSeasonTeamsSeasonidQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .SeasonTeams(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['SeasonTeams']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['SeasonTeams']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatSeasonTeamsSeasonidQueryKey>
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
      ...getFormatSeasonTeamsSeasonidQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFormatSeasonTeamsSeasonid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['SeasonTeams']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['SeasonTeams']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['SeasonTeams']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['SeasonTeams']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatSeasonTeamsSeasonidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['SeasonTeams']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFormatSeasonTeamsSeasonidQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFormatStandingsRoundidQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['Standings']>[0],
) {
  return ['{format}', '/{format}/Standings/{roundid}', params, params2] as const
}

export function getFormatStandingsRoundidQueryOptions<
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
    ReturnType<typeof getFormatStandingsRoundidQueryKey>
  >({
    queryKey: getFormatStandingsRoundidQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .Standings(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['Standings']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Standings']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatStandingsRoundidQueryKey>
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
      ...getFormatStandingsRoundidQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFormatStandingsRoundid<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['Standings']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatStandingsRoundidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['Standings']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFormatStandingsRoundidQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFormatTeamGameStatsByDateDateQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['TeamGameStatsByDate']>[0],
) {
  return ['{format}', '/{format}/TeamGameStatsByDate/{date}', params, params2] as const
}

export function getFormatTeamGameStatsByDateDateQueryOptions<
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['TeamGameStatsByDate']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['TeamGameStatsByDate']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['TeamGameStatsByDate']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatTeamGameStatsByDateDateQueryKey>
  >({
    queryKey: getFormatTeamGameStatsByDateDateQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .TeamGameStatsByDate(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['TeamGameStatsByDate']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['TeamGameStatsByDate']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatTeamGameStatsByDateDateQueryKey>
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
      ...getFormatTeamGameStatsByDateDateQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFormatTeamGameStatsByDateDate<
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['TeamGameStatsByDate']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['TeamGameStatsByDate']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatTeamGameStatsByDateDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['TeamGameStatsByDate']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFormatTeamGameStatsByDateDateQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFormatTeamSeasonStatsRoundidQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['TeamSeasonStats']>[0],
) {
  return ['{format}', '/{format}/TeamSeasonStats/{roundid}', params, params2] as const
}

export function getFormatTeamSeasonStatsRoundidQueryOptions<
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
    ReturnType<typeof getFormatTeamSeasonStatsRoundidQueryKey>
  >({
    queryKey: getFormatTeamSeasonStatsRoundidQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .TeamSeasonStats(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['TeamSeasonStats']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['TeamSeasonStats']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatTeamSeasonStatsRoundidQueryKey>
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
      ...getFormatTeamSeasonStatsRoundidQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFormatTeamSeasonStatsRoundid<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['TeamSeasonStats']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatTeamSeasonStatsRoundidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['TeamSeasonStats']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFormatTeamSeasonStatsRoundidQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useFormatTeams<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['Teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['Teams']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['Teams']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatTeamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['Teams']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFormatTeamsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFormatTeams<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['Teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['Teams']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['Teams']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatTeamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['Teams']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFormatTeamsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFormatUpcomingScheduleByPlayerPlayeridQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['UpcomingScheduleByPlayer']>[0],
) {
  return ['{format}', '/{format}/UpcomingScheduleByPlayer/{playerid}', params, params2] as const
}

export function getFormatUpcomingScheduleByPlayerPlayeridQueryOptions<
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['UpcomingScheduleByPlayer']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['UpcomingScheduleByPlayer']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['UpcomingScheduleByPlayer']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatUpcomingScheduleByPlayerPlayeridQueryKey>
  >({
    queryKey: getFormatUpcomingScheduleByPlayerPlayeridQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .UpcomingScheduleByPlayer(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['UpcomingScheduleByPlayer']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['UpcomingScheduleByPlayer']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatUpcomingScheduleByPlayerPlayeridQueryKey>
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
      ...getFormatUpcomingScheduleByPlayerPlayeridQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFormatUpcomingScheduleByPlayerPlayerid<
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['UpcomingScheduleByPlayer']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['UpcomingScheduleByPlayer']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatUpcomingScheduleByPlayerPlayeridQueryKey>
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
  return useSuspenseQuery(
    {
      ...getFormatUpcomingScheduleByPlayerPlayeridQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFormatVenuesQueryKey(params: Parameters<typeof client>[0]) {
  return ['{format}', '/{format}/Venues', params] as const
}

export function getFormatVenuesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['Venues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['Venues']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['Venues']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['Venues']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatVenuesQueryKey>
  >({
    queryKey: getFormatVenuesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).Venues.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFormatVenues<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['Venues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['Venues']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['Venues']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatVenuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['Venues']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFormatVenuesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFormatVenues<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['Venues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['Venues']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['Venues']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatVenuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['Venues']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFormatVenuesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}
