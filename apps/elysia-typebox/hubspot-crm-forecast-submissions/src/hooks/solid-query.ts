import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function getForecastSubmissions202609EventsQueryOptions<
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
>(options?: Parameters<(typeof client)['forecast-submissions']['2026-09']['events']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['forecast-submissions']['2026-09']['events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getForecastSubmissions202609EventsQueryKey>
  >({
    queryKey: getForecastSubmissions202609EventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['forecast-submissions']['2026-09'].events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createForecastSubmissions202609Events<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['forecast-submissions']['2026-09']['events']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getForecastSubmissions202609EventsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['forecast-submissions']['2026-09']['events']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getForecastSubmissions202609EventsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}
