import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getAnalyticsKey() {
  return ['analytics'] as const
}

export function getAnalyticsItineraryPriceMetricsQueryKey(
  options: Parameters<(typeof client.analytics)['itinerary-price-metrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analytics', '/analytics/itinerary-price-metrics', keyArgs] as const
}

export function getAnalyticsItineraryPriceMetricsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.analytics)['itinerary-price-metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.analytics)['itinerary-price-metrics']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.analytics)['itinerary-price-metrics']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.analytics)['itinerary-price-metrics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnalyticsItineraryPriceMetricsQueryKey>
  >({
    queryKey: getAnalyticsItineraryPriceMetricsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.analytics['itinerary-price-metrics'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAnalyticsItineraryPriceMetrics<
  TData = Extract<
    Awaited<ReturnType<(typeof client.analytics)['itinerary-price-metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.analytics)['itinerary-price-metrics']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.analytics)['itinerary-price-metrics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAnalyticsItineraryPriceMetricsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.analytics)['itinerary-price-metrics']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAnalyticsItineraryPriceMetricsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}
