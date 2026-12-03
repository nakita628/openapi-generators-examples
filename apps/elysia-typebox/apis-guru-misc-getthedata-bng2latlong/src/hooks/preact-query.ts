import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getBng2latlongKey() {
  return ['bng2latlong'] as const
}

export function getBng2latlongEastingNorthingQueryKey(
  params: Parameters<typeof client.bng2latlong>[0],
  params2: Parameters<ReturnType<typeof client.bng2latlong>>[0],
) {
  return ['bng2latlong', '/bng2latlong/{easting}/{northing}', params, params2] as const
}

export function getBng2latlongEastingNorthingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bng2latlong>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bng2latlong>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bng2latlong>[0],
  params2: Parameters<ReturnType<typeof client.bng2latlong>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.bng2latlong>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.bng2latlong>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBng2latlongEastingNorthingQueryKey>
  >({
    queryKey: getBng2latlongEastingNorthingQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bng2latlong(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBng2latlongEastingNorthing<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bng2latlong>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bng2latlong>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bng2latlong>[0],
  params2: Parameters<ReturnType<typeof client.bng2latlong>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.bng2latlong>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBng2latlongEastingNorthingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.bng2latlong>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBng2latlongEastingNorthingQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBng2latlongEastingNorthing<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bng2latlong>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bng2latlong>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bng2latlong>[0],
  params2: Parameters<ReturnType<typeof client.bng2latlong>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.bng2latlong>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBng2latlongEastingNorthingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.bng2latlong>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBng2latlongEastingNorthingQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
