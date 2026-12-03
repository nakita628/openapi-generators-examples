import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getGetfullnamematchKey() {
  return ['getfullnamematch'] as const
}

export function getGetfullnamematchQueryKey(
  options: Parameters<typeof client.getfullnamematch.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getfullnamematch', '/getfullnamematch', keyArgs] as const
}

export function getGetfullnamematchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.getfullnamematch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getfullnamematch.get>>['error'], null>,
>(options: Parameters<typeof client.getfullnamematch.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getfullnamematch.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetfullnamematchQueryKey>
  >({
    queryKey: getGetfullnamematchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getfullnamematch.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGetfullnamematch<
  TData = Extract<Awaited<ReturnType<typeof client.getfullnamematch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getfullnamematch.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.getfullnamematch.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetfullnamematchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getfullnamematch.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGetfullnamematchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGetfullnamematch<
  TData = Extract<Awaited<ReturnType<typeof client.getfullnamematch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getfullnamematch.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.getfullnamematch.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetfullnamematchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getfullnamematch.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGetfullnamematchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
