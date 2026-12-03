import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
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

export function useGetweather<
  TData = Extract<Awaited<ReturnType<typeof client.getweather.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getweather.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.getweather.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetweatherQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getweather.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGetweatherQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGetweather<
  TData = Extract<Awaited<ReturnType<typeof client.getweather.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getweather.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.getweather.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetweatherQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getweather.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGetweatherQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
