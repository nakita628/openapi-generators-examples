import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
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

export function getReferenceDataRecommendedLocationsQueryOptions(
  options: Parameters<(typeof client)['reference-data']['recommended-locations']['get']>[0],
) {
  return {
    queryKey: getReferenceDataRecommendedLocationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['reference-data']['recommended-locations'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['reference-data']['recommended-locations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['reference-data']['recommended-locations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReferenceDataRecommendedLocationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getReferenceDataRecommendedLocationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['reference-data']['recommended-locations'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
