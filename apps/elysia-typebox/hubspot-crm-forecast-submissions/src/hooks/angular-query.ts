import { injectQuery, queryOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions } from '@tanstack/angular-query'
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

export function injectForecastSubmissions202609Events<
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
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['forecast-submissions']['2026-09']['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getForecastSubmissions202609EventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['forecast-submissions']['2026-09']['events']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getForecastSubmissions202609EventsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}
