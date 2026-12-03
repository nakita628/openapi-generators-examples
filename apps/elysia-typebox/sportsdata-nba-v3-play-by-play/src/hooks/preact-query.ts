import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getFormatKey() {
  return ['{format}'] as const
}

export function getFormatPlayByPlayGameidQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayByPlay']>[0],
) {
  return ['{format}', '/{format}/PlayByPlay/{gameid}', params, params2] as const
}

export function getFormatPlayByPlayGameidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlay']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlay']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayByPlay']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['PlayByPlay']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlay']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatPlayByPlayGameidQueryKey>
  >({
    queryKey: getFormatPlayByPlayGameidQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .PlayByPlay(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFormatPlayByPlayGameid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlay']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlay']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayByPlay']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlay']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatPlayByPlayGameidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['PlayByPlay']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFormatPlayByPlayGameidQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFormatPlayByPlayGameid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlay']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlay']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayByPlay']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlay']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatPlayByPlayGameidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['PlayByPlay']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFormatPlayByPlayGameidQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFormatPlayByPlayDeltaDateMinutesQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayByPlayDelta']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['PlayByPlayDelta']>>[0],
) {
  return [
    '{format}',
    '/{format}/PlayByPlayDelta/{date}/{minutes}',
    params,
    params2,
    params3,
  ] as const
}

export function getFormatPlayByPlayDeltaDateMinutesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlayDelta']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlayDelta']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayByPlayDelta']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['PlayByPlayDelta']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlayDelta']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlayDelta']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatPlayByPlayDeltaDateMinutesQueryKey>
  >({
    queryKey: getFormatPlayByPlayDeltaDateMinutesQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .PlayByPlayDelta(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFormatPlayByPlayDeltaDateMinutes<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlayDelta']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlayDelta']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayByPlayDelta']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['PlayByPlayDelta']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlayDelta']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatPlayByPlayDeltaDateMinutesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlayDelta']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFormatPlayByPlayDeltaDateMinutesQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFormatPlayByPlayDeltaDateMinutes<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlayDelta']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlayDelta']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayByPlayDelta']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['PlayByPlayDelta']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlayDelta']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatPlayByPlayDeltaDateMinutesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlayDelta']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFormatPlayByPlayDeltaDateMinutesQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
