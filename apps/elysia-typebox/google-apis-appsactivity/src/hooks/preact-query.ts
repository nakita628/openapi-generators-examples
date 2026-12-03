import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getActivitiesKey() {
  return ['activities'] as const
}

export function getActivitiesQueryKey(options?: Parameters<typeof client.activities.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['activities', '/activities', keyArgs] as const
}

export function getActivitiesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.activities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.activities.get>>['error'], null>,
>(options?: Parameters<typeof client.activities.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.activities.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getActivitiesQueryKey>
  >({
    queryKey: getActivitiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.activities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActivities<
  TData = Extract<Awaited<ReturnType<typeof client.activities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.activities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.activities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getActivitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.activities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getActivitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActivities<
  TData = Extract<Awaited<ReturnType<typeof client.activities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.activities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.activities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getActivitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.activities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getActivitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
