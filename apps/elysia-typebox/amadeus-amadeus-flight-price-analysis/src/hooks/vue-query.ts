import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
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

export function getAnalyticsItineraryPriceMetricsQueryOptions(
  options: Parameters<(typeof client.analytics)['itinerary-price-metrics']['get']>[0],
) {
  return {
    queryKey: getAnalyticsItineraryPriceMetricsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.analytics['itinerary-price-metrics'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAnalyticsItineraryPriceMetrics<
  TData = Extract<
    Awaited<ReturnType<(typeof client.analytics)['itinerary-price-metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.analytics)['itinerary-price-metrics']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.analytics)['itinerary-price-metrics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.analytics)['itinerary-price-metrics']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnalyticsItineraryPriceMetricsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.analytics)['itinerary-price-metrics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnalyticsItineraryPriceMetricsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.analytics['itinerary-price-metrics'].get({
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
