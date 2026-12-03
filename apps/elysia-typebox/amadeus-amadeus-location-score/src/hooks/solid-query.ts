import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function getLocationAnalyticsCategoryRatedAreasQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.location.analytics)['category-rated-areas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.location.analytics)['category-rated-areas']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.location.analytics)['category-rated-areas']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.location.analytics)['category-rated-areas']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLocationAnalyticsCategoryRatedAreasQueryKey>
  >({
    queryKey: getLocationAnalyticsCategoryRatedAreasQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.location.analytics['category-rated-areas'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLocationAnalyticsCategoryRatedAreas<
  TData = Extract<
    Awaited<ReturnType<(typeof client.location.analytics)['category-rated-areas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.location.analytics)['category-rated-areas']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.location.analytics)['category-rated-areas']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLocationAnalyticsCategoryRatedAreasQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.location.analytics)['category-rated-areas']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getLocationAnalyticsCategoryRatedAreasQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}
