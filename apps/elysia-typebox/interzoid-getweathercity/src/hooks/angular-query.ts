import { injectQuery, queryOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getGetweatherKey() {
  return ['getweather'] as const
}

export function getGetweatherQueryKey(options: Parameters<typeof client.getweather.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getweather', '/getweather', keyArgs] as const
}

export function getGetweatherQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.getweather.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getweather.get>>['error'], null>,
>(options: Parameters<typeof client.getweather.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getweather.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetweatherQueryKey>
  >({
    queryKey: getGetweatherQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getweather.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectGetweather<
  TData = Extract<Awaited<ReturnType<typeof client.getweather.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getweather.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.getweather.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetweatherQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getweather.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGetweatherQueryOptions<TData, TError>(clientOptions), ...query }
  })
}
