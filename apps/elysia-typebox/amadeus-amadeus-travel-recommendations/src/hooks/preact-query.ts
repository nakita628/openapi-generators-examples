import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getReferenceDataKey() {
  return ['reference-data'] as const
}

export function getReferenceDataRecommendedLocationsQueryKey(
  options: Parameters<(typeof client)['reference-data']['recommended-locations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reference-data', '/reference-data/recommended-locations', keyArgs] as const
}

export function getReferenceDataRecommendedLocationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['reference-data']['recommended-locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['reference-data']['recommended-locations']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['reference-data']['recommended-locations']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['reference-data']['recommended-locations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReferenceDataRecommendedLocationsQueryKey>
  >({
    queryKey: getReferenceDataRecommendedLocationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['reference-data']['recommended-locations'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useReferenceDataRecommendedLocations<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['reference-data']['recommended-locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['reference-data']['recommended-locations']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['reference-data']['recommended-locations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReferenceDataRecommendedLocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['reference-data']['recommended-locations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getReferenceDataRecommendedLocationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseReferenceDataRecommendedLocations<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['reference-data']['recommended-locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['reference-data']['recommended-locations']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['reference-data']['recommended-locations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReferenceDataRecommendedLocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['reference-data']['recommended-locations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getReferenceDataRecommendedLocationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
