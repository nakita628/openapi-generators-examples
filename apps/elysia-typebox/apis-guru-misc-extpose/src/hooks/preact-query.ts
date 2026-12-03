import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getUserExtensionsKey() {
  return ['user-extensions'] as const
}

export function getUserExtensionsQueryKey() {
  return ['user-extensions', '/user-extensions'] as const
}

export function getUserExtensionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['user-extensions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['user-extensions']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['user-extensions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['user-extensions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserExtensionsQueryKey>
  >({
    queryKey: getUserExtensionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['user-extensions'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserExtensions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['user-extensions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['user-extensions']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['user-extensions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserExtensionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['user-extensions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserExtensionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserExtensions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['user-extensions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['user-extensions']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['user-extensions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserExtensionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['user-extensions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserExtensionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
