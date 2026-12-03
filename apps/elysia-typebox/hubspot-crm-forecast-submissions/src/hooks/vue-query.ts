import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getForecastSubmissionsKey() {
  return ['forecast-submissions'] as const
}

export function getForecastSubmissions202609EventsQueryKey(
  options?: Parameters<(typeof client)['forecast-submissions']['2026-09']['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['forecast-submissions', '/forecast-submissions/2026-09/events', keyArgs] as const
}

export function getForecastSubmissions202609EventsQueryOptions(
  options?: Parameters<(typeof client)['forecast-submissions']['2026-09']['events']['get']>[0],
) {
  return {
    queryKey: getForecastSubmissions202609EventsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['forecast-submissions']['2026-09'].events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useForecastSubmissions202609Events<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['forecast-submissions']['2026-09']['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['forecast-submissions']['2026-09']['events']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['forecast-submissions']['2026-09']['events']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client)['forecast-submissions']['2026-09']['events']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getForecastSubmissions202609EventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['forecast-submissions']['2026-09']['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getForecastSubmissions202609EventsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['forecast-submissions']['2026-09'].events.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
