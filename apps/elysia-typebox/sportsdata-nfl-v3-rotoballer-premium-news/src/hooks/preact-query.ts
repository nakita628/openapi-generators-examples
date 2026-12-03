import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getFormatKey() {
  return ['{format}'] as const
}

export function getFormatRotoBallerPremiumNewsQueryKey(params: Parameters<typeof client>[0]) {
  return ['{format}', '/{format}/RotoBallerPremiumNews', params] as const
}

export function getFormatRotoBallerPremiumNewsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['RotoBallerPremiumNews']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNews']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatRotoBallerPremiumNewsQueryKey>
  >({
    queryKey: getFormatRotoBallerPremiumNewsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).RotoBallerPremiumNews.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFormatRotoBallerPremiumNews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNews']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatRotoBallerPremiumNewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['RotoBallerPremiumNews']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFormatRotoBallerPremiumNewsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFormatRotoBallerPremiumNews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNews']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatRotoBallerPremiumNewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['RotoBallerPremiumNews']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFormatRotoBallerPremiumNewsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFormatRotoBallerPremiumNewsByDateDateQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['RotoBallerPremiumNewsByDate']>[0],
) {
  return ['{format}', '/{format}/RotoBallerPremiumNewsByDate/{date}', params, params2] as const
}

export function getFormatRotoBallerPremiumNewsByDateDateQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByDate']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByDate']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['RotoBallerPremiumNewsByDate']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByDate']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByDate']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatRotoBallerPremiumNewsByDateDateQueryKey>
  >({
    queryKey: getFormatRotoBallerPremiumNewsByDateDateQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .RotoBallerPremiumNewsByDate(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFormatRotoBallerPremiumNewsByDateDate<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByDate']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByDate']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['RotoBallerPremiumNewsByDate']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByDate']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatRotoBallerPremiumNewsByDateDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByDate']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFormatRotoBallerPremiumNewsByDateDateQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFormatRotoBallerPremiumNewsByDateDate<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByDate']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByDate']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['RotoBallerPremiumNewsByDate']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByDate']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatRotoBallerPremiumNewsByDateDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByDate']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFormatRotoBallerPremiumNewsByDateDateQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFormatRotoBallerPremiumNewsByPlayerIDPlayeridQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['RotoBallerPremiumNewsByPlayerID']>[0],
) {
  return [
    '{format}',
    '/{format}/RotoBallerPremiumNewsByPlayerID/{playerid}',
    params,
    params2,
  ] as const
}

export function getFormatRotoBallerPremiumNewsByPlayerIDPlayeridQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByPlayerID']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByPlayerID']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['RotoBallerPremiumNewsByPlayerID']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByPlayerID']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByPlayerID']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatRotoBallerPremiumNewsByPlayerIDPlayeridQueryKey>
  >({
    queryKey: getFormatRotoBallerPremiumNewsByPlayerIDPlayeridQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .RotoBallerPremiumNewsByPlayerID(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFormatRotoBallerPremiumNewsByPlayerIDPlayerid<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByPlayerID']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByPlayerID']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['RotoBallerPremiumNewsByPlayerID']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByPlayerID']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatRotoBallerPremiumNewsByPlayerIDPlayeridQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByPlayerID']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFormatRotoBallerPremiumNewsByPlayerIDPlayeridQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFormatRotoBallerPremiumNewsByPlayerIDPlayerid<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByPlayerID']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByPlayerID']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['RotoBallerPremiumNewsByPlayerID']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByPlayerID']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatRotoBallerPremiumNewsByPlayerIDPlayeridQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByPlayerID']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFormatRotoBallerPremiumNewsByPlayerIDPlayeridQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFormatRotoBallerPremiumNewsByTeamTeamQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['RotoBallerPremiumNewsByTeam']>[0],
) {
  return ['{format}', '/{format}/RotoBallerPremiumNewsByTeam/{team}', params, params2] as const
}

export function getFormatRotoBallerPremiumNewsByTeamTeamQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByTeam']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByTeam']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['RotoBallerPremiumNewsByTeam']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByTeam']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByTeam']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatRotoBallerPremiumNewsByTeamTeamQueryKey>
  >({
    queryKey: getFormatRotoBallerPremiumNewsByTeamTeamQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .RotoBallerPremiumNewsByTeam(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFormatRotoBallerPremiumNewsByTeamTeam<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByTeam']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByTeam']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['RotoBallerPremiumNewsByTeam']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByTeam']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatRotoBallerPremiumNewsByTeamTeamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByTeam']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFormatRotoBallerPremiumNewsByTeamTeamQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFormatRotoBallerPremiumNewsByTeamTeam<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByTeam']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByTeam']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['RotoBallerPremiumNewsByTeam']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByTeam']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatRotoBallerPremiumNewsByTeamTeamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByTeam']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFormatRotoBallerPremiumNewsByTeamTeamQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
