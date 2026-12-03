import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getLocationKey() {
  return ['location'] as const
}

export function getLocationAnalyticsCategoryRatedAreasQueryKey(
  options: Parameters<(typeof client.location.analytics)['category-rated-areas']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['location', '/location/analytics/category-rated-areas', keyArgs] as const
}

export function getLocationAnalyticsCategoryRatedAreasQueryOptions(
  options: Parameters<(typeof client.location.analytics)['category-rated-areas']['get']>[0],
) {
  return {
    queryKey: getLocationAnalyticsCategoryRatedAreasQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.location.analytics['category-rated-areas'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLocationAnalyticsCategoryRatedAreas<
  TData = Extract<
    Awaited<ReturnType<(typeof client.location.analytics)['category-rated-areas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.location.analytics)['category-rated-areas']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.location.analytics)['category-rated-areas']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.location.analytics)['category-rated-areas']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLocationAnalyticsCategoryRatedAreasQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.location.analytics)['category-rated-areas']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLocationAnalyticsCategoryRatedAreasQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.location.analytics['category-rated-areas'].get({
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
