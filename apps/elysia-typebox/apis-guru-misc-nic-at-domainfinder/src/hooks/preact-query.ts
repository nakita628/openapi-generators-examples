import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiV1SuggestQueryKey(options: Parameters<typeof client.api.v1.suggest.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/suggest', keyArgs] as const
}

export function getApiV1SuggestQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.suggest.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.suggest.get>>['error'], null>,
>(options: Parameters<typeof client.api.v1.suggest.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.suggest.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SuggestQueryKey>
  >({
    queryKey: getApiV1SuggestQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.suggest.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Suggest<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.suggest.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.suggest.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.suggest.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SuggestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.suggest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1SuggestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Suggest<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.suggest.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.suggest.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.suggest.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SuggestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.suggest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1SuggestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
