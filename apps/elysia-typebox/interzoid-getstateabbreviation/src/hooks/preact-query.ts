import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getGetstateabbreviationKey() {
  return ['getstateabbreviation'] as const
}

export function getGetstateabbreviationQueryKey(
  options: Parameters<typeof client.getstateabbreviation.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getstateabbreviation', '/getstateabbreviation', keyArgs] as const
}

export function getGetstateabbreviationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.getstateabbreviation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getstateabbreviation.get>>['error'], null>,
>(options: Parameters<typeof client.getstateabbreviation.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getstateabbreviation.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetstateabbreviationQueryKey>
  >({
    queryKey: getGetstateabbreviationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getstateabbreviation.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGetstateabbreviation<
  TData = Extract<
    Awaited<ReturnType<typeof client.getstateabbreviation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getstateabbreviation.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.getstateabbreviation.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetstateabbreviationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getstateabbreviation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGetstateabbreviationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGetstateabbreviation<
  TData = Extract<
    Awaited<ReturnType<typeof client.getstateabbreviation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getstateabbreviation.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.getstateabbreviation.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetstateabbreviationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getstateabbreviation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGetstateabbreviationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
